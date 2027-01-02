using Azure.Identity;
using DataverseConnection;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Xrm.Sdk;
using SharedContext.Dao;

namespace ConsoleJobs;

public static class JobSetup
{
    public static JobContext Initialize(string[] args)
    {
        return Initialize(args, null);
    }

    public static JobContext Initialize(string[] args, Action<IServiceCollection>? configureServices)
    {
        ArgumentNullException.ThrowIfNull(args);
        var broker = Environment.GetEnvironmentVariable("DataverseTokenBrokerSocket");
        if (broker != null && args.Length > 0)
            throw new ArgumentException("Omit the URL when using the managed Dataverse connection.", nameof(args));

        var url = broker != null ? Environment.GetEnvironmentVariable("DataverseUrl") : args.FirstOrDefault();
        var dataverseUri = new Uri(url ?? throw new InvalidOperationException("Dataverse URL is required"));

        var services = new ServiceCollection();
        services.AddLogging(builder => builder.AddConsole());
        services.AddDataverseWithOrganizationServices(options =>
        {
            if (broker != null)
            {
                options.CredentialType = DataverseCredentialType.Broker;
                options.TokenBrokerSocket = broker;
            }
            else
            {
                options.TokenCredential = new AzureCliCredential();
            }

            options.DataverseUrl = dataverseUri.ToString();
        });

        configureServices?.Invoke(services);

        var sp = services.BuildServiceProvider();
        var orgService = sp.GetRequiredService<IOrganizationService>();
        var logger = sp.GetRequiredService<ILoggerFactory>().CreateLogger("ConsoleJob");
        var dao = new DataverseAccessObject(orgService, logger);

        var ctx = new JobContext(orgService, dao, dataverseUri, sp, logger);

        logger.LogInformation($"Connected to {ctx.DataverseUri}");

        return ctx;
    }
}
