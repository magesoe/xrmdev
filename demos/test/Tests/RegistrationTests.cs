using DataverseRegistration;
using Microsoft.Xrm.Sdk;
using XrmBedrock.SharedContext;

namespace Tests;

public class RegistrationTests
{
    private readonly IPluginExecutionContext context = Substitute.For<IPluginExecutionContext>();
    private readonly ITracingService trace = Substitute.For<ITracingService>();
    private readonly IServiceProvider services = Substitute.For<IServiceProvider>();

    public RegistrationTests()
    {
        services.GetService(typeof(IPluginExecutionContext)).Returns(context);
        services.GetService(typeof(ITracingService)).Returns(trace);
        services.GetService(typeof(IOrganizationServiceFactory)).Returns(Substitute.For<IOrganizationServiceFactory>());
    }

    [Fact]
    public void RenamePassesBothImagesToTheService()
    {
        context.PrimaryEntityName.Returns("account");
        context.MessageName.Returns("Update");
        context.Stage.Returns(40);
        context.InputParameters.Returns(new ParameterCollection { ["Target"] = new Account { Name = "After" } });
        context.PreEntityImages.Returns(new EntityImageCollection { ["PreImage"] = new Account { Name = "Before" } });
        context.PostEntityImages.Returns(new EntityImageCollection { ["PostImage"] = new Account { Name = "After", AccountNumber = "42" } });

        new Rename().Execute(services);

        trace.Received().Trace("42: Before → After");
    }

    [Fact]
    public void FormatLabelMapsTheRequestAndResponse()
    {
        context.MessageName.Returns("fnp_FormatAccountLabel");
        context.InputParameters.Returns(new ParameterCollection { ["AccountNumber"] = "42", ["Name"] = "Warehouse" });
        context.OutputParameters.Returns(new ParameterCollection());

        new FormatAccountLabel().Execute(services);

        Assert.Equal("42 – Warehouse", context.OutputParameters["Label"]);
    }
}
