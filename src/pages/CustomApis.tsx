import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Workflow, Shield, Code, Database } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import AvoidedApproach from '../components/AvoidedApproach';

const CustomApis: React.FC = () => {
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
              Modern <span className="gradient-text">Custom API Development</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Build strongly-typed, secure Custom APIs with automated registration and comprehensive testing capabilities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Code className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Type-Safe Parameters</h3>
              <p className="text-slate-400">Define request and response parameters with compile-time type safety, eliminating runtime parameter errors.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Workflow className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Automated Registration</h3>
              <p className="text-slate-400">Custom API definitions are automatically registered to Dataverse based on your code declarations.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Shield className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Security by Design</h3>
              <p className="text-slate-400">Configure privilege requirements and binding types declaratively in code with compile-time validation.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Database className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Local Testing</h3>
              <p className="text-slate-400">Test Custom APIs locally with full execution context simulation and comprehensive test coverage.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Custom API Implementation <span className="gradient-text">Example</span>
            </h2>

            <div className="mb-8 text-slate-300">
              <p className="text-lg mb-4">
                Custom APIs are defined entirely in code using a fluent registration API. Request and response parameters are strongly-typed, providing compile-time validation and automatic API metadata deployment. The same registration metadata enables seamless local testing.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              <div className="bg-slate-800 rounded-xl overflow-hidden">
                <div className="bg-primary-600 px-6 py-3">
                  <h3 className="text-lg font-semibold text-white">Custom API Logic</h3>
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
                    {`public class CalculateRevenueAPI : CustomAPI
{
    public CalculateRevenueAPI()
    {
        // In-code registration with fluent API
        RegisterCustomAPI(
            "new_CalculateRevenue",
            Execute
        )
        .MakeFunction() // GET request
        .SetBindingType(BindingType.Entity, "account")
        .AddRequestParameter(
            new CustomAPIRequestParameter(
                "StartDate",
                RequestParameterType.DateTime,
                isOptional: false
            )
        )
        .AddRequestParameter(
            new CustomAPIRequestParameter(
                "EndDate",
                RequestParameterType.DateTime,
                isOptional: false
            )
        )
        .AddResponseProperty(
            new CustomAPIResponseProperty(
                "TotalRevenue",
                RequestParameterType.Decimal
            )
        )
        .AddResponseProperty(
            new CustomAPIResponseProperty(
                "InvoiceCount",
                RequestParameterType.Integer
            )
        );
    }

    private void Execute(
        IServiceProvider serviceProvider)
    {
        var context = serviceProvider
            .GetService<IPluginExecutionContext>();
        var service = serviceProvider
            .GetService<IOrganizationService>();

        // Get bound entity and parameters
        var accountRef = (EntityReference)context
            .InputParameters["Target"];
        var startDate = (DateTime)context
            .InputParameters["StartDate"];
        var endDate = (DateTime)context
            .InputParameters["EndDate"];

        // Query invoices
        var query = new QueryExpression("invoice")
        {
            ColumnSet = new ColumnSet("totalamount"),
            Criteria = new FilterExpression
            {
                Conditions =
                {
                    new ConditionExpression(
                        "customerid",
                        ConditionOperator.Equal,
                        accountRef.Id),
                    new ConditionExpression(
                        "createdon",
                        ConditionOperator.GreaterEqual,
                        startDate),
                    new ConditionExpression(
                        "createdon",
                        ConditionOperator.LessEqual,
                        endDate)
                }
            }
        };

        var invoices = service
            .RetrieveMultiple(query).Entities;

        var totalRevenue = invoices
            .Sum(i => i.GetAttributeValue<Money>(
                "totalamount")?.Value ?? 0);

        // Return strongly-typed response
        context.OutputParameters["TotalRevenue"] =
            totalRevenue;
        context.OutputParameters["InvoiceCount"] =
            invoices.Count;
    }
}`}
                  </SyntaxHighlighter>
                </div>
              </div>

              <div className="bg-slate-800 rounded-xl overflow-hidden">
                <div className="bg-secondary-600 px-6 py-3">
                  <h3 className="text-lg font-semibold text-white">Test</h3>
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
public void CalculateRevenue_MultipleInvoices_Success()
{
    // Arrange
    var accountId = _orgService.Create(
        new Account { Name = "Contoso" }
    );

    var startDate = new DateTime(2024, 1, 1);
    var endDate = new DateTime(2024, 12, 31);

    // Create test invoices
    _orgService.Create(new Entity("invoice")
    {
        ["customerid"] = new EntityReference(
            "account", accountId),
        ["totalamount"] = new Money(1000),
        ["createdon"] = new DateTime(2024, 3, 15)
    });

    _orgService.Create(new Entity("invoice")
    {
        ["customerid"] = new EntityReference(
            "account", accountId),
        ["totalamount"] = new Money(2500),
        ["createdon"] = new DateTime(2024, 6, 20)
    });

    // Act - execute Custom API locally
    var request = new OrganizationRequest(
        "new_CalculateRevenue")
    {
        ["Target"] = new EntityReference(
            "account", accountId),
        ["StartDate"] = startDate,
        ["EndDate"] = endDate
    };

    var response = _orgService.Execute(request);

    // Assert - strongly-typed response
    Assert.Equal(
        3500m,
        response["TotalRevenue"]
    );
    Assert.Equal(
        2,
        response["InvoiceCount"]
    );
}

[Fact]
public void CalculateRevenue_OutsideDateRange_Zero()
{
    // Arrange
    var accountId = _orgService.Create(
        new Account { Name = "Fabrikam" }
    );

    _orgService.Create(new Entity("invoice")
    {
        ["customerid"] = new EntityReference(
            "account", accountId),
        ["totalamount"] = new Money(1000),
        ["createdon"] = new DateTime(2023, 12, 31)
    });

    // Act
    var request = new OrganizationRequest(
        "new_CalculateRevenue")
    {
        ["Target"] = new EntityReference(
            "account", accountId),
        ["StartDate"] = new DateTime(2024, 1, 1),
        ["EndDate"] = new DateTime(2024, 12, 31)
    };

    var response = _orgService.Execute(request);

    // Assert
    Assert.Equal(0m, response["TotalRevenue"]);
    Assert.Equal(0, response["InvoiceCount"]);
}`}
                  </SyntaxHighlighter>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-xl border border-primary-500/30">
              <h3 className="text-2xl font-bold mb-6 text-center gradient-text">Why This Approach Works</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-primary-500/20 p-2 rounded">
                      <Code size={20} className="text-primary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Type-Safe Contract</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Parameters and responses are strongly-typed:
                  </p>
                  <code className="block mt-2 text-xs text-primary-300 bg-slate-950 p-2 rounded">
                    AddRequestParameter("StartDate", DateTime)
                  </code>
                  <p className="text-slate-400 text-sm mt-2">
                    Compiler validates the contract. No runtime casting errors.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-secondary-500/20 p-2 rounded">
                      <Workflow size={20} className="text-secondary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Fluent Registration</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Chain methods to define metadata:
                  </p>
                  <code className="block mt-2 text-xs text-primary-300 bg-slate-950 p-2 rounded">
                    .MakeFunction().SetBindingType(...)
                  </code>
                  <p className="text-slate-400 text-sm mt-2">
                    Extracted at build, deployed automatically.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-primary-500/20 p-2 rounded">
                      <Database size={20} className="text-primary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Entity Binding</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Bind to specific entities:
                  </p>
                  <code className="block mt-2 text-xs text-primary-300 bg-slate-950 p-2 rounded">
                    SetBindingType(BindingType.Entity, "account")
                  </code>
                  <p className="text-slate-400 text-sm mt-2">
                    Ensures security context, simplifies logic.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-secondary-500/20 p-2 rounded">
                      <Shield size={20} className="text-secondary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Local Testing</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Execute Custom APIs in tests:
                  </p>
                  <code className="block mt-2 text-xs text-primary-300 bg-slate-950 p-2 rounded">
                    _orgService.Execute(request)
                  </code>
                  <p className="text-slate-400 text-sm mt-2">
                    Identical behavior to production. No deployment needed.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-bold mb-6 text-center gradient-text">What We Explicitly Avoid</h3>
              <p className="text-slate-300 text-center mb-6">
                These are common approaches that we intentionally avoid in favor of modern, type-safe Custom API development:
              </p>

              <div className="space-y-4">
                <AvoidedApproach
                  title="Plugin Registration Tool for Custom API Registration"
                  reasons={[
                    'Manual process for defining API metadata and parameters',
                    'No compile-time validation of parameter types or names',
                    'Easy to create mismatches between code and registration',
                    'Parameters defined separately from the code that uses them',
                    'Difficult to maintain consistency across environments',
                    'No way to code review API definitions'
                  ]}
                />

                <AvoidedApproach
                  title="Dataverse Maker Portal for API Creation"
                  reasons={[
                    'Clickops approach with no version control',
                    'Changes aren\'t tracked or auditable',
                    'Can\'t be included in pull requests for review',
                    'Prone to human error during manual configuration',
                    'No automated way to replicate across environments',
                    'API definitions live separately from implementation'
                  ]}
                />

                <AvoidedApproach
                  title="Loosely-Typed Parameter Handling"
                  reasons={[
                    'Runtime errors from parameter type mismatches',
                    'No intellisense when working with parameters',
                    'Manual casting required throughout the code',
                    'Easy to misspell parameter names without detection',
                    'Difficult to refactor when parameter types change',
                    'Testing must cover all possible type mismatches'
                  ]}
                />

                <AvoidedApproach
                  title="Manual Security Configuration"
                  reasons={[
                    'Security requirements not visible in code',
                    'Easy to forget to configure privilege checks',
                    'No compile-time validation of security settings',
                    'Risk of security drift between environments',
                    'Difficult to audit security across all APIs',
                    'Changes to security not tracked in version control'
                  ]}
                />

                <AvoidedApproach
                  title="Testing Only via HTTP Calls"
                  reasons={[
                    'Requires deployed environment to run tests',
                    'Slow feedback loop for development',
                    'Difficult to test error conditions and edge cases',
                    'Can\'t easily run in CI/CD pipeline',
                    'Authentication setup adds complexity',
                    'Network issues can cause flaky tests'
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Tools & Resources
            </h2>
            <div className="bg-slate-800 p-8 rounded-xl">
              <h3 className="text-2xl font-semibold mb-4">
                <span className="gradient-text">XrmBedrock</span>
              </h3>
              <p className="text-slate-300 mb-6">
                Full support for Custom API development with automated registration, type-safe parameters, and comprehensive testing support.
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
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomApis;
