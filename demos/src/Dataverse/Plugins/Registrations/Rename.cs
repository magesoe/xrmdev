using DataverseLogic;
using XrmBedrock.SharedContext;
using XrmPluginCore.Enums;

namespace DataverseRegistration;

/// <summary>Traces changes to the account name.</summary>
public class Rename : Plugin
{
    public Rename()
    {
        RegisterStep<Account, AccountService>(
            EventOperation.Update,
            ExecutionStage.PostOperation,
            s => s.LogRename)
            .AddFilteredAttributes(a => a.Name)
            .WithPreImage(a => a.Name)
            .WithPostImage(
                a => a.Name,
                a => a.AccountNumber);
    }
}
