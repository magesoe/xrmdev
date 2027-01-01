using DataverseRegistration;
using Microsoft.Xrm.Sdk;

namespace DataverseLogic;

public class AccountService(ITracingService trace)
{
    public void LogRename(
        Rename_Account_Update_PostOperationPreImage? before,
        Rename_Account_Update_PostOperationPostImage? after)
    {
        if (before is null || after is null || before.Name == after.Name)
            return;

        trace.Trace($"{after.AccountNumber}: {before.Name} → {after.Name}");
    }

    public FormatAccountLabelResponse FormatLabel(
        FormatAccountLabelRequest request)
    {
        if (request is null)
            throw new ArgumentNullException(nameof(request));

        trace.Trace("Formatting account label");
        return new FormatAccountLabelResponse(
            label: $"{request.AccountNumber} – {request.Name}");
    }
}
