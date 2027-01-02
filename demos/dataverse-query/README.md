# That shouldn’t compile

[TeamDirectoryJob](../src/Dataverse/ConsoleJobs/Jobs/TeamDirectoryJob.cs) is a read-only comparison. The article imports the marked excerpts from this file. Don't put environment-specific data in it.

From `demos/`, [generate the context](../README.md#verify-the-demo) again after upgrading XrmContext. The job needs `team`, `systemuser` and `businessunit` including the generated metadata for the team membership intersect.

```sh
aviary-connect status
aviary-connect run dataverse -- dotnet run -c Release --project src/Dataverse/ConsoleJobs -- TeamDirectory
```

Outside a managed workspace, follow the [console job instructions](../src/Dataverse/ConsoleJobs/README.md) and pass the development URL after `TeamDirectory`.

Use a small, stable development environment with read access to these tables and at least one enabled member of a security group team. The job fails on empty comparison samples or incomplete pages. The mapper groups **flat** rows; for larger environments collect every page before mapping. Counts are observations, not hard-coded assertions.

- The job compares the sorted team names (including duplicates) from FetchXML, QueryExpression, LINQ and DataverseQuery. CT0015–CT0017 are intentional warnings for the comparison reads, even in Release.
- It probes the LINQ provider for `Contains`, `Any` and `All`. If support changes, revisit the note.
- It checks the directory against a flat FetchXML join, checks the reverse expansion against the enabled user IDs and group memberships, then compares DataverseQuery 1.0.3 relationship filters with the full directory. The two name-only projections use `WhereAny` and `WhereAny` plus `WhereAll`. Separate ID checks cover `WhereAll`, `WhereNotAll` and `WhereNotAny`, including empty teams.
- To repeat the compile-time check, temporarily replace `label.Name` with `label.TeamId` in `StaffedNames`. Build the console project and expect CS1061. Undo the edit before running the job.

The article run mapped 366 rows into 53 teams (315 memberships, 51 empty teams). Two teams had enabled members. `WhereAll` matched 52 teams, including 51 empty teams. Requiring at least one member as well left one team. No record values are needed to report the results.
