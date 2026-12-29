using Microsoft.PowerPlatform.Dataverse.Client;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using XrmBedrock.SharedContext;
using Task = System.Threading.Tasks.Task;

namespace DataverseService.UtilityArea;

public class DataverseNotificationService(IOrganizationServiceAsync2 client)
{
    private readonly IOrganizationServiceAsync2 client = client;

    public Task NotifyOwner(EntityReference recordRef, string title, string message)
    {
        ArgumentNullException.ThrowIfNull(recordRef);

        // The target table is supplied at runtime, so there is no single generated proxy to use.
#pragma warning disable CT0014
        var record = client.Retrieve(recordRef.LogicalName, recordRef.Id, new ColumnSet("ownerid"));
#pragma warning restore CT0014
        var owner = record.GetAttributeValue<EntityReference>("ownerid");

        // Generated enum names depend on the Dataverse language, but option values do not.
        const notification_iconid failure = (notification_iconid)100000002;
        const notification_toasttype timed = (notification_toasttype)200000000;

        var request = new OrganizationRequest
        {
            RequestName = "SendAppNotification",
            Parameters = new ParameterCollection
            {
                ["Title"] = title,
                ["Recipient"] = owner,
                ["Body"] = message,
                ["IconType"] = new OptionSetValue((int)failure),
                ["ToastType"] = new OptionSetValue((int)timed),
            },
        };

        return client.ExecuteAsync(request);
    }
}
