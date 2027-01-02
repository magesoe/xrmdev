using DataverseQuery.QueryBuilder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Xrm.Sdk.Query;
using SharedContext.Dao;
using XrmBedrock.SharedContext;

namespace DataverseLogic.Azure;

public static class AzureConfigSetter
{
    // Sets the storage account url from the environment variable fnp_AzureStorageAccountUrl
    public static void AddAzureConfig(this IServiceCollection services)
    {
        services.AddScoped(provider =>
        {
            var dao = provider.GetRequiredService<IAdminDataverseAccessObjectService>();

            var query = new QueryExpressionBuilder<EnvironmentVariableValue>()
                .Select(v => v.Value)
                .Expand(v => v.environmentvariabledefinition_environmentvariablevalue, definition => definition
                    .Where(d => d.SchemaName, ConditionOperator.Equal, "fnp_AzureStorageAccountUrl"))
                .Top(1)
                .Build();
            var urlFromEnvVar = dao.RetrieveList<EnvironmentVariableValue>(query).FirstOrDefault()?.Value;

            var storageAccountUrl = urlFromEnvVar ?? "https://www.microsoft.com/";

            return new AzureConfig(
                new Uri(storageAccountUrl));
        });
    }
}
