using DataverseQuery.QueryBuilder;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using XrmBedrock.SharedContext;

namespace ConsoleJobs.Jobs;

/// <summary>Compares team projections against independent Dataverse reads.</summary>
public partial class TeamDirectoryJob : IJob
{
    // Choice labels depend on the language used to generate the proxies.
    private const team_type Owner = (team_type)0;
    private const team_type SecurityGroup = (team_type)2;

    public void Run(JobContext ctx)
    {
        ArgumentNullException.ThrowIfNull(ctx);
        var service = ctx.OrgService;
        var expected = Fetch(service).ToArray();
        CheckNames(expected, Expression(service));
        CheckNames(expected, Linq(service));
        ProbeLinq(service);
        CheckNames(expected, Project(service));
        CheckNames(expected, Directory(service));
        Console.WriteLine("All comparisons passed.");
    }

    private static IEnumerable<string> Fetch(IOrganizationService service)
    {
        // example: fetch
        var fetch = new FetchExpression("""
            <fetch>
              <entity name="team">
                <attribute name="name" />
                <filter>
                  <condition attribute="teamtype" operator="in">
                    <value>0</value><value>2</value>
                  </condition>
                </filter>
              </entity>
            </fetch>
            """);
        return Read(service, fetch).Entities
            .Select(row => row.GetAttributeValue<string>("name"));

        // end
    }

    private static IEnumerable<string> Expression(IOrganizationService service)
    {
        // example: expression
        var query = new QueryExpression(Team.EntityLogicalName)
        {
            ColumnSet = new ColumnSet(Team.GetColumnName(t => t.Name)),
        };
        query.Criteria.AddCondition(
            Team.GetColumnName(t => t.TeamType), ConditionOperator.In, 0, 2);
        return Read(service, query).Entities
            .Select(row => row.ToEntity<Team>().Name);

        // end
    }

    private static string[] Linq(IOrganizationService service)
    {
        // example: linq
        using var xrm = new Xrm(service);
        return xrm.TeamSet
            .Where(t => t.TeamType == Owner || t.TeamType == SecurityGroup)
            .Select(t => t.Name)
            .ToArray();

        // end
    }

    private static void ProbeLinq(IOrganizationService service)
    {
        using var xrm = new Xrm(service);
        team_type?[] types = [Owner, SecurityGroup];
        Probe("Contains", xrm.TeamSet.Where(t => types.Contains(t.TeamType)));
        Probe("Any", xrm.TeamSet.Where(t => t.teammembership_association.Any(u => u.IsDisabled == false)));
        Probe("All", xrm.TeamSet.Where(t => t.teammembership_association.All(u => u.IsDisabled == false)));

        static void Probe(string operation, IQueryable<Team> query)
        {
            try
            {
                _ = query.Select(t => t.Name).Take(1).ToArray();
                Console.WriteLine($"LINQ {operation} now runs; revisit the field note.");
            }
            catch (NotSupportedException)
            {
                Console.WriteLine($"LINQ {operation}: NotSupportedException");
            }
        }
    }

    private static IEnumerable<string?> Project(IOrganizationService service)
    {
        // example: project
        var (query, map) = new QueryExpressionBuilder<Team>()
            .Where(t => t.TeamType, ConditionOperator.In, Owner, SecurityGroup)
            .Select(t => t.Name)
            .Build<TeamName>();

        var rows = map(Read(service, query));
        return rows.Select(row => row.Name);

        // end
    }

    private static IEnumerable<string?> Directory(IOrganizationService service)
    {
        // example: directory
        var (query, map) = new QueryExpressionBuilder<Team>()
            .Where(t => t.TeamType, ConditionOperator.In, Owner, SecurityGroup)
            .Select(t => t.TeamId, t => t.Name, t => t.TeamType)
            .Expand(t => t.business_unit_teams, unit => unit.Select(b => b.Name))
            .Expand(t => t.teammembership_association, members => members
                .Select(u => u.SystemUserId, u => u.IsDisabled)
                .Expand(u => u.business_unit_system_users, unit => unit.Select(b => b.Name)))
            .Build<DirectoryRow>();

        var page = Read(service, query);
        var teams = map(page);

        // end
        Console.WriteLine($"{page.Entities.Count} rows, {teams.Count} teams");
        var pairs = teams.SelectMany(
            t => t.teammembership_association,
            (t, u) => (t.TeamId, u.SystemUserId, u.IsDisabled, TeamUnit: t.business_unit_teams?.Name,
                UserUnit: u.business_unit_system_users?.Name)).ToArray();
        var baseline = Memberships(service).ToArray();
        if (pairs.Length == 0 || pairs.Length != baseline.Length || !baseline.ToHashSet().SetEquals(pairs))
            throw new InvalidOperationException("The mapped memberships differ from the flat join.");

        CheckUsers(service, teams);
        CheckRelationshipFilters(service, teams);
        Console.WriteLine($"{pairs.Length} memberships, {teams.Count(t => t.teammembership_association.Count == 0)} empty teams");
        return teams.Select(t => t.Name);
    }

    private static void CheckUsers(IOrganizationService service, IReadOnlyList<DirectoryRow> teams)
    {
        // example: users
        var (query, map) = new QueryExpressionBuilder<SystemUser>()
            .Where(u => u.IsDisabled, ConditionOperator.Equal, false)
            .Select(u => u.SystemUserId)
            .Expand(u => u.business_unit_system_users, b => b.Select(x => x.Name))
            .Expand(u => u.teammembership_association, groups => groups
                .Where(t => t.TeamType, ConditionOperator.Equal, SecurityGroup)
                .Select(t => t.TeamId, t => t.Name)
                .Expand(t => t.business_unit_teams, b => b.Select(x => x.Name)))
            .Build<UserRow>();

        var users = map(Read(service, query));

        // end
        var enabled = new FetchExpression("""
            <fetch><entity name="systemuser">
              <attribute name="systemuserid" />
              <filter><condition attribute="isdisabled" operator="eq" value="0" /></filter>
            </entity></fetch>
            """);
        var ids = Read(service, enabled).Entities.Select(u => (Guid?)u.Id).ToHashSet();
        if (ids.Count != users.Count || !ids.SetEquals(users.Select(u => u.SystemUserId)))
            throw new InvalidOperationException("Filtered expansion lost or repeated enabled users.");

        var expected = teams.Where(t => t.TeamType == SecurityGroup)
            .SelectMany(
                t => t.teammembership_association.Where(m => m.IsDisabled == false),
                (t, m) => (m.SystemUserId, UserUnit: m.business_unit_system_users?.Name, t.TeamId, t.Name, TeamUnit: t.business_unit_teams?.Name))
            .ToHashSet();
        var actual = users.SelectMany(
            u => u.teammembership_association,
            (u, t) => (u.SystemUserId, UserUnit: u.business_unit_system_users?.Name, t.TeamId, t.Name, TeamUnit: t.business_unit_teams?.Name)).ToArray();
        if (expected.Count == 0 || actual.Length != expected.Count || !expected.SetEquals(actual))
            throw new InvalidOperationException("The two directions disagree on security group membership.");
        Console.WriteLine($"{users.Count} enabled users, {actual.Length} security group memberships, {users.Count(u => u.teammembership_association.Count == 0)} without a group");
    }

    private static IEnumerable<string?> StaffedNames(IOrganizationService service)
    {
        // example: names
        var (query, map) = new QueryExpressionBuilder<Team>()
            .Where(t => t.TeamType, ConditionOperator.In, Owner, SecurityGroup)
            .WhereAny(t => t.teammembership_association, members => members
                .Where(u => u.IsDisabled, ConditionOperator.Equal, false))
            .Select(t => t.Name)
            .Build<TeamLabel>();

        var labels = map(Read(service, query));
        return labels.Select(label => label.Name);

        // end
    }

    private static IEnumerable<string?> AllEnabledNames(IOrganizationService service)
    {
        // example: all
        var (query, map) = new QueryExpressionBuilder<Team>()
            .Where(t => t.TeamType, ConditionOperator.In, Owner, SecurityGroup)
            .WhereAny(t => t.teammembership_association)
            .WhereAll(t => t.teammembership_association, members => members
                .Where(u => u.IsDisabled, ConditionOperator.Equal, false))
            .Select(t => t.Name)
            .Build<AllEnabledLabel>();

        return map(Read(service, query)).Select(label => label.Name);

        // end
    }

    private static void CheckRelationshipFilters(IOrganizationService service, IReadOnlyList<DirectoryRow> teams)
    {
        var staffed = teams.Where(t => t.teammembership_association.Any(u => u.IsDisabled == false)).ToArray();
        CheckNames(staffed.Select(t => t.Name), StaffedNames(service));
        var allEnabled = staffed.Where(t => t.teammembership_association.All(u => u.IsDisabled == false)).ToArray();
        CheckNames(allEnabled.Select(t => t.Name), AllEnabledNames(service));
        Console.WriteLine($"Any enabled: {staffed.Length} teams; non-empty and all enabled: {allEnabled.Length} teams");

        Check(
            "All",
            q => q.WhereAll(t => t.teammembership_association, m => m.Where(u => u.IsDisabled, ConditionOperator.Equal, false)),
            t => t.teammembership_association.All(u => u.IsDisabled == false));
        Check(
            "NotAll",
            q => q.WhereNotAll(t => t.teammembership_association, m => m.Where(u => u.IsDisabled, ConditionOperator.Equal, false)),
            t => !t.teammembership_association.All(u => u.IsDisabled == false));
        Check(
            "NotAny",
            q => q.WhereNotAny(t => t.teammembership_association, m => m.Where(u => u.IsDisabled, ConditionOperator.Equal, false)),
            t => !t.teammembership_association.Any(u => u.IsDisabled == false));

        void Check(string name, Action<QueryExpressionBuilder<Team>> filter, Func<DirectoryRow, bool> matches)
        {
            var builder = new QueryExpressionBuilder<Team>()
                .Where(t => t.TeamType, ConditionOperator.In, Owner, SecurityGroup)
                .Select(t => t.TeamId);
            filter(builder);
            var actual = Read(service, builder.Build()).Entities;
            var expected = teams.Where(matches).Select(t => t.TeamId).ToHashSet();
            if (actual.Count != expected.Count || !expected.SetEquals(actual.Select(t => (Guid?)t.Id)))
                throw new InvalidOperationException($"{name} disagrees with the directory.");
            Console.WriteLine($"{name}: {actual.Count} teams");
        }
    }

    private static IEnumerable<(Guid? Team, Guid? User, bool? Disabled, string? TeamUnit, string? UserUnit)> Memberships(IOrganizationService service)
    {
        var fetch = new FetchExpression("""
            <fetch>
              <entity name="team">
                <attribute name="teamid" />
                <filter><condition attribute="teamtype" operator="in"><value>0</value><value>2</value></condition></filter>
                <link-entity name="businessunit" from="businessunitid" to="businessunitid" alias="tu">
                  <attribute name="name" />
                </link-entity>
                <link-entity name="teammembership" from="teamid" to="teamid">
                  <link-entity name="systemuser" from="systemuserid" to="systemuserid" alias="u">
                    <attribute name="systemuserid" />
                    <attribute name="isdisabled" />
                    <link-entity name="businessunit" from="businessunitid" to="businessunitid" alias="bu">
                      <attribute name="name" />
                    </link-entity>
                  </link-entity>
                </link-entity>
              </entity>
            </fetch>
            """);
        foreach (var row in Read(service, fetch).Entities)
        {
            yield return (row.Id, (Guid)row.GetAttributeValue<AliasedValue>("u.systemuserid").Value,
                (bool)row.GetAttributeValue<AliasedValue>("u.isdisabled").Value,
                (string)row.GetAttributeValue<AliasedValue>("tu.name").Value,
                (string)row.GetAttributeValue<AliasedValue>("bu.name").Value);
        }
    }

    private static EntityCollection Read(IOrganizationService service, QueryBase query)
    {
        var page = service.RetrieveMultiple(query);
        if (page.MoreRecords)
            throw new InvalidOperationException("Demo requires one complete page. Combine all pages before mapping.");
        return page;
    }

    private static void CheckNames(IEnumerable<string?> expected, IEnumerable<string?> actual)
    {
        if (!expected.Order(StringComparer.Ordinal).SequenceEqual(actual.Order(StringComparer.Ordinal), StringComparer.Ordinal))
            throw new InvalidOperationException("The team names differ.");
    }
}
