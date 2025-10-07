import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Cloud, Lock, Zap, Share2 } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const AzureIntegration: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="pt-20">
      <section className="py-20 relative overflow-hidden">
        <div className="animated-bg"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            ref={ref}
            className="max-w-4xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Seamless <span className="gradient-text">Azure Integration</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Build integrated solutions spanning Dataverse and Azure with type-safe communication and secure architecture.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Lock className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure by Design</h3>
              <p className="text-slate-400">Use managed identities for authentication between Dataverse and Azure services—no secrets in code.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Share2 className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Compile-Time Coupling</h3>
              <p className="text-slate-400">Share types between Dataverse and Azure for compile-time validation while maintaining loose runtime coupling.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Cloud className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Azure Functions</h3>
              <p className="text-slate-400">Extend Dataverse with serverless Azure Functions for compute-intensive or long-running operations.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Zap className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Local Testing</h3>
              <p className="text-slate-400">Test the complete integration locally including message queues and service bus communication.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Azure Integration <span className="gradient-text">Example</span>
            </h2>

            <div className="mb-8 text-slate-300">
              <p className="text-lg mb-4">
                XrmBedrock enables secure, type-safe communication between Dataverse and Azure using managed identities and strongly-typed message contracts. The same messages are shared between sender and receiver—ensuring compile-time coupling while maintaining loose runtime coupling. Most importantly, the entire integration is testable locally.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-semibold mb-6 text-center">Shared Message Definition</h3>
              <div className="bg-slate-800 rounded-xl overflow-hidden max-w-4xl mx-auto">
                <div className="bg-primary-600 px-6 py-3">
                  <h4 className="text-lg font-semibold text-white">Shared.Messages/InvoiceGenerationMessage.cs</h4>
                </div>
                <div className="p-6">
                  <SyntaxHighlighter
                    language="csharp"
                    style={vscDarkPlus}
                    customStyle={{
                      margin: 0,
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                    }}
                  >
                    {`// This class is shared between Dataverse and Azure projects
// Both sender and receiver reference the same strongly-typed contract
namespace Shared.Messages;

public class InvoiceGenerationMessage
{
    public Guid InvoiceCollectionId { get; set; }
    public Guid AccountId { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public string Currency { get; set; }
    public decimal TotalAmount { get; set; }

    // Serialize to JSON for queue transport
    public string ToJson() =>
        JsonSerializer.Serialize(this);

    // Deserialize from JSON
    public static InvoiceGenerationMessage FromJson(string json) =>
        JsonSerializer.Deserialize<InvoiceGenerationMessage>(json);
}`}
                  </SyntaxHighlighter>
                </div>
              </div>
              <p className="text-center text-slate-400 mt-4">
                Both the Dataverse plugin and Azure Function reference this shared assembly, ensuring type safety across the integration boundary.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              <div className="bg-slate-800 rounded-xl overflow-hidden">
                <div className="bg-primary-600 px-6 py-3">
                  <h3 className="text-lg font-semibold text-white">Dataverse: Send Message to Queue</h3>
                </div>
                <div className="p-6">
                  <SyntaxHighlighter
                    language="csharp"
                    style={vscDarkPlus}
                    customStyle={{
                      margin: 0,
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                    }}
                  >
                    {`public class InvoiceCollectionPlugin : Plugin
{
    public InvoiceCollectionPlugin()
    {
        RegisterPluginStep<InvoiceCollection>(
            EventOperation.Update,
            ExecutionStage.PostOperation,
            Execute
        )
        .SetExecutionMode(ExecutionMode.Asynchronous);
    }

    private void Execute(IServiceProvider sp)
    {
        var context = sp.GetService<
            IPluginExecutionContext>();
        var target = context.InputParameters["Target"]
            as Entity;

        // Create strongly-typed message
        var message = new InvoiceGenerationMessage
        {
            InvoiceCollectionId = target.Id,
            AccountId = target.GetAttributeValue<
                EntityReference>("accountid").Id,
            StartDate = target.GetAttributeValue<
                DateTime>("startdate"),
            EndDate = target.GetAttributeValue<
                DateTime>("enddate"),
            Currency = target.GetAttributeValue<
                string>("currency"),
            TotalAmount = target.GetAttributeValue<
                Money>("totalamount").Value
        };

        // Send to Azure Queue using managed identity
        var queueUri = new Uri(
            "https://myaccount.queue.core.windows.net/invoices"
        );

        var credential = new DefaultAzureCredential();
        var queueClient = new QueueClient(
            queueUri,
            credential
        );

        // Send strongly-typed message
        var encodedMessage = Convert.ToBase64String(
            Encoding.UTF8.GetBytes(message.ToJson())
        );

        queueClient.SendMessage(encodedMessage);

        sp.GetService<ITracingService>().Trace(
            $"Sent invoice generation message for {target.Id}"
        );
    }
}`}
                  </SyntaxHighlighter>
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl overflow-hidden">
                <div className="bg-secondary-600 px-6 py-3">
                  <h3 className="text-lg font-semibold text-white">Azure: Process Queue Message</h3>
                </div>
                <div className="p-6">
                  <SyntaxHighlighter
                    language="csharp"
                    style={vscDarkPlus}
                    customStyle={{
                      margin: 0,
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                    }}
                  >
                    {`public class InvoiceGenerationFunction
{
    private readonly IOrganizationService _orgService;

    public InvoiceGenerationFunction(
        IOrganizationService orgService)
    {
        _orgService = orgService;
    }

    [Function("InvoiceGeneration")]
    public async Task Run(
        [QueueTrigger(
            "invoices",
            Connection = "AzureWebJobsStorage")]
        string queueMessage,
        FunctionContext context)
    {
        var logger = context.GetLogger(
            "InvoiceGeneration");

        // Deserialize strongly-typed message
        var message = InvoiceGenerationMessage
            .FromJson(queueMessage);

        logger.LogInformation(
            $"Processing invoice for collection {message.InvoiceCollectionId}"
        );

        // Generate invoice in Dataverse
        var invoice = new Entity("invoice")
        {
            ["invoicecollectionid"] = new EntityReference(
                "invoicecollection",
                message.InvoiceCollectionId),
            ["customerid"] = new EntityReference(
                "account",
                message.AccountId),
            ["startdate"] = message.StartDate,
            ["enddate"] = message.EndDate,
            ["currency"] = message.Currency,
            ["totalamount"] = new Money(message.TotalAmount)
        };

        var invoiceId = _orgService.Create(invoice);

        // Update collection status
        var collection = new Entity(
            "invoicecollection",
            message.InvoiceCollectionId)
        {
            ["status"] = new OptionSetValue(
                InvoiceCollection_Status.Generated),
            ["invoiceid"] = new EntityReference(
                "invoice",
                invoiceId)
        };

        _orgService.Update(collection);

        logger.LogInformation(
            $"Created invoice {invoiceId}"
        );
    }
}`}
                  </SyntaxHighlighter>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl overflow-hidden mb-12">
              <div className="bg-primary-600 px-6 py-3">
                <h3 className="text-lg font-semibold text-white">Integration Test: Complete Flow</h3>
              </div>
              <div className="p-6">
                <SyntaxHighlighter
                  language="csharp"
                  style={vscDarkPlus}
                  customStyle={{
                    margin: 0,
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                  }}
                >
                  {`[Fact]
public void InvoiceGeneration_EndToEnd_Success()
{
    // Arrange - Create test data in local mock environment
    var accountId = _orgService.Create(new Account { Name = "Contoso" });

    var collectionId = _orgService.Create(new Entity("invoicecollection")
    {
        ["accountid"] = new EntityReference("account", accountId),
        ["startdate"] = new DateTime(2024, 1, 1),
        ["enddate"] = new DateTime(2024, 12, 31),
        ["currency"] = "USD",
        ["totalamount"] = new Money(5000),
        ["status"] = new OptionSetValue(InvoiceCollection_Status.Pending)
    });

    // Act - Update triggers plugin, which sends message to in-memory queue
    _orgService.Update(new Entity("invoicecollection", collectionId)
    {
        ["status"] = new OptionSetValue(InvoiceCollection_Status.Processing)
    });

    // Execute queued messages locally (simulates Azure Function execution)
    _messageExecutor.ExecuteMessages();

    // Assert - Verify entire integration worked
    var collection = _orgService.Retrieve(
        "invoicecollection",
        collectionId,
        new ColumnSet(true)
    );

    // Collection status updated to Generated
    Assert.Equal(
        InvoiceCollection_Status.Generated,
        collection.GetAttributeValue<OptionSetValue>("status").Value
    );

    // Invoice was created and linked
    var invoiceRef = collection.GetAttributeValue<EntityReference>("invoiceid");
    Assert.NotNull(invoiceRef);

    var invoice = _orgService.Retrieve(
        "invoice",
        invoiceRef.Id,
        new ColumnSet(true)
    );

    Assert.Equal(accountId, invoice.GetAttributeValue<EntityReference>("customerid").Id);
    Assert.Equal(5000m, invoice.GetAttributeValue<Money>("totalamount").Value);
}`}
                </SyntaxHighlighter>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-xl border border-primary-500/30">
              <h3 className="text-2xl font-bold mb-6 text-center gradient-text">Why This Approach Works</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-primary-500/20 p-2 rounded">
                      <Lock size={20} className="text-primary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Managed Identity</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Zero secrets in code:
                  </p>
                  <code className="block mt-2 text-xs text-primary-300 bg-slate-950 p-2 rounded">
                    new DefaultAzureCredential()
                  </code>
                  <p className="text-slate-400 text-sm mt-2">
                    Azure handles authentication automatically. No connection strings, no keys.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-secondary-500/20 p-2 rounded">
                      <Share2 size={20} className="text-secondary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Shared Message Types</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Same class, both projects:
                  </p>
                  <code className="block mt-2 text-xs text-primary-300 bg-slate-950 p-2 rounded">
                    InvoiceGenerationMessage
                  </code>
                  <p className="text-slate-400 text-sm mt-2">
                    Compiler enforces the contract. No magic strings or casting.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-primary-500/20 p-2 rounded">
                      <Cloud size={20} className="text-primary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Loose Runtime Coupling</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Queue acts as buffer
                  </p>
                  <p className="text-slate-400 text-sm mt-2">
                    Azure down? Messages queue safely. Scale services independently.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-secondary-500/20 p-2 rounded">
                      <Zap size={20} className="text-secondary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Full Local Testing</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Test end-to-end locally:
                  </p>
                  <code className="block mt-2 text-xs text-primary-300 bg-slate-950 p-2 rounded">
                    _messageExecutor.ExecuteMessages()
                  </code>
                  <p className="text-slate-400 text-sm mt-2">
                    Plugin → Queue → Function → Dataverse. Seconds, not minutes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Security & Authentication
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Managed Identities</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">System-assigned or user-assigned managed identities for Azure resources</li>
                  <li className="list-disc">No secrets or connection strings stored in code or configuration</li>
                  <li className="list-disc">Azure RBAC for fine-grained access control</li>
                  <li className="list-disc">Automatic credential rotation without code changes</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Service-to-Service Authentication</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Dataverse plugins acquire tokens using managed identity</li>
                  <li className="list-disc">Azure Functions validate tokens from Dataverse</li>
                  <li className="list-disc">End-to-end audit trail of service communication</li>
                  <li className="list-disc">Network isolation with Private Endpoints when needed</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Key Vault Integration</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Store third-party API keys and secrets in Azure Key Vault</li>
                  <li className="list-disc">Reference secrets in configuration without exposing values</li>
                  <li className="list-disc">Centralized secret management and rotation</li>
                  <li className="list-disc">Access logging and monitoring of secret usage</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Tools & Resources
            </h2>
            <div className="space-y-6">
              <div className="bg-slate-800 p-8 rounded-xl">
                <h3 className="text-2xl font-semibold mb-4">
                  <span className="gradient-text">Azure Functions</span>
                </h3>
                <p className="text-slate-300 mb-6">
                  Serverless compute platform for extending Dataverse with custom business logic and integrations.
                </p>
                <a
                  href="https://learn.microsoft.com/azure/azure-functions/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  View Documentation
                </a>
              </div>

              <div className="bg-slate-800 p-8 rounded-xl">
                <h3 className="text-2xl font-semibold mb-4">
                  <span className="gradient-text">XrmBedrock</span>
                </h3>
                <p className="text-slate-300 mb-6">
                  Comprehensive framework for building integrated Dataverse and Azure solutions with managed identity support and local testing.
                </p>
                <a
                  href="https://github.com/delegateas/XrmBedrock"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  View on GitHub
                </a>
              </div>

              <div className="bg-slate-800 p-8 rounded-xl">
                <h3 className="text-2xl font-semibold mb-4">
                  <span className="gradient-text">Azure SDK for .NET</span>
                </h3>
                <p className="text-slate-300 mb-6">
                  Official Azure SDKs with built-in managed identity support for Storage, Service Bus, Key Vault, and more.
                </p>
                <a
                  href="https://learn.microsoft.com/dotnet/azure/sdk/azure-sdk-for-dotnet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  View Documentation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AzureIntegration;
