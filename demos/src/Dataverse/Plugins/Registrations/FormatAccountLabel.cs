using DataverseLogic;
using XrmPluginCore.Enums;

namespace DataverseRegistration;

/// <summary>Formats the account number and name for display.</summary>
public class FormatAccountLabel : Plugin
{
    public FormatAccountLabel()
    {
        RegisterAPI<AccountService>(
            nameof(FormatAccountLabel),
            s => s.FormatLabel)
            .AddRequestParameter(
                "Name", CustomApiParameterType.String)
            .AddRequestParameter(
                "AccountNumber", CustomApiParameterType.String)
            .AddResponseProperty(
                "Label", CustomApiParameterType.String);
    }
}
