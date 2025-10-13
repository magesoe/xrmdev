import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, CheckCircle, Zap, TestTube } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import AvoidedApproach from '../components/AvoidedApproach';

const Plugins: React.FC = () => {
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
              Modern <span className="gradient-text">Plugin Development</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Build Dataverse plugins using modern .NET patterns, comprehensive testing, and automated deployment—all while targeting .NET Framework 4.6.2.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Code2 className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Dependency Injection</h3>
              <p className="text-slate-400">Write plugins using modern IoC containers and constructor injection, making code testable and maintainable.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <CheckCircle className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Compile-Time Safety</h3>
              <p className="text-slate-400">Catch errors at compile time with strongly-typed entities, messages, and plugin registration attributes.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <TestTube className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Local Testing</h3>
              <p className="text-slate-400">Test and debug plugins locally without deploying to Dataverse, with full integration testing support.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Zap className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Automated Registration</h3>
              <p className="text-slate-400">Plugin steps are automatically registered based on code, eliminating manual Plugin Registration Tool usage.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Plugin Implementation <span className="gradient-text">Example</span>
            </h2>

            <div className="mb-8 text-slate-300">
              <p className="text-lg mb-4">
                With XrmBedrock, plugin registration happens directly in code using a fluent API. No more manual Plugin Registration Tool usage—the registration metadata lives alongside your logic and is automatically deployed.
              </p>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-semibold mb-6 text-center">Business Logic Service</h3>
              <div className="bg-slate-800 rounded-xl overflow-hidden max-w-4xl mx-auto mb-6">
                <div className="bg-primary-600 px-6 py-3">
                  <h4 className="text-lg font-semibold text-white">Services/AccountCategoryService.cs</h4>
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
                    {`// Business logic separated from plugin infrastructure
// This service is fully testable and reusable
public class AccountCategoryService(
    IOrganizationService orgService,
    ITracingService tracingService)
{
    // Static method called directly from RegisterPluginStep
    public static void Execute(IServiceProvider serviceProvider)
    {
        var context = serviceProvider
            .GetService<IPluginExecutionContext>();
        var service = serviceProvider
            .GetService<AccountCategoryService>();

        var target = context.InputParameters["Target"] as Entity;
        var account = target.ToEntity<Account>();

        // Delegate to instance method
        service.UpdateAccountCategory(account);
    }

    public void UpdateAccountCategory(Account account)
    {
        if (account.Revenue == null)
        {
            tracingService.Trace(
                $"Account {account.Id} has no revenue, skipping");
            return;
        }

        // Business rule: High revenue accounts are Preferred
        if (account.Revenue.Value > 1000000)
        {
            account.AccountCategoryCode =
                Account_AccountCategoryCode.PreferredCustomer;

            tracingService.Trace(
                $"Set account {account.Id} to Preferred Customer");

            orgService.Update(account);
        }
        // Business rule: Medium revenue accounts are Standard
        else if (account.Revenue.Value > 100000)
        {
            account.AccountCategoryCode =
                Account_AccountCategoryCode.Standard;

            tracingService.Trace(
                $"Set account {account.Id} to Standard");

            orgService.Update(account);
        }
    }
}`}
                  </SyntaxHighlighter>
                </div>
              </div>
              <p className="text-center text-slate-400 mt-4">
                The service uses C# 12 primary constructor syntax for clean dependency injection. The static <code className="text-slate-300">Execute</code> method handles plugin context extraction, while the instance method contains pure business logic—fully testable without plugin infrastructure.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              <div className="bg-slate-800 rounded-xl overflow-hidden">
                <div className="bg-primary-600 px-6 py-3">
                  <h3 className="text-lg font-semibold text-white">Plugin Registration</h3>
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
                    {`public class AccountCreatePlugin : Plugin
{
    public AccountCreatePlugin()
    {
        // In-code registration - no PRT needed!
        // Service method called directly - no Execute wrapper!
        RegisterPluginStep<Account>(
            EventOperation.Create,
            ExecutionStage.PostOperation,
            AccountCategoryService.Execute
        )
        .SetExecutionMode(ExecutionMode.Asynchronous)
        .AddFilteredAttributes(
            nameof(Account.Revenue),
            nameof(Account.NumberOfEmployees)
        );
    }

    protected override void ConfigureServices(
        IServiceCollection services)
    {
        // Register your services for DI
        services.AddTransient<AccountCategoryService>();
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
public void AccountCreate_HighRevenue_SetsPreferred()
{
    // Arrange - uses XrmMockup for local testing
    var account = new Account
    {
        Name = "Contoso",
        Revenue = new Money(1500000),
        NumberOfEmployees = 250
    };

    // Act - plugin executes automatically!
    var createdId = _orgService.Create(account);

    // Assert
    var result = _orgService.Retrieve(
        Account.EntityLogicalName,
        createdId,
        new ColumnSet(true)
    ).ToEntity<Account>();

    Assert.Equal(
        Account_AccountCategoryCode.PreferredCustomer,
        result.AccountCategoryCode
    );
}

[Fact]
public void AccountCreate_MediumRevenue_SetsStandard()
{
    // Arrange
    var account = new Account
    {
        Name = "Medium Corp",
        Revenue = new Money(500000)
    };

    // Act
    var createdId = _orgService.Create(account);

    // Assert
    var result = _orgService.Retrieve(
        Account.EntityLogicalName,
        createdId,
        new ColumnSet(true)
    ).ToEntity<Account>();

    Assert.Equal(
        Account_AccountCategoryCode.Standard,
        result.AccountCategoryCode
    );
}

[Fact]
public void AccountCreate_LowRevenue_NoChange()
{
    // Arrange
    var account = new Account
    {
        Name = "Small Corp",
        Revenue = new Money(50000)
    };

    // Act
    var createdId = _orgService.Create(account);

    // Assert
    var result = _orgService.Retrieve(
        Account.EntityLogicalName,
        createdId,
        new ColumnSet(true)
    ).ToEntity<Account>();

    Assert.Null(result.AccountCategoryCode);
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
                      <Code2 size={20} className="text-primary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Modern C# 12</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Primary constructor syntax eliminates boilerplate:
                  </p>
                  <code className="block mt-2 text-xs text-primary-300 bg-slate-950 p-2 rounded">
                    AccountCategoryService(IOrganizationService svc)
                  </code>
                  <p className="text-slate-400 text-sm mt-2">
                    No fields, no assignments—just clean DI.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-primary-500/20 p-2 rounded">
                      <Zap size={20} className="text-primary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Direct Registration</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    No wrapper methods needed:
                  </p>
                  <code className="block mt-2 text-xs text-primary-300 bg-slate-950 p-2 rounded">
                    RegisterPluginStep(..., Service.Execute)
                  </code>
                  <p className="text-slate-400 text-sm mt-2">
                    Plugin class stays minimal—just 10 lines!
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-secondary-500/20 p-2 rounded">
                      <CheckCircle size={20} className="text-secondary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Separation of Concerns</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Plugin = infrastructure<br/>
                    Service = business logic
                  </p>
                  <p className="text-slate-400 text-sm mt-2">
                    Each class has one job. Clean, testable, reusable.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-secondary-500/20 p-2 rounded">
                      <TestTube size={20} className="text-secondary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Built-in DI Container</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Override <code className="text-primary-400">ConfigureServices()</code>
                  </p>
                  <p className="text-slate-400 text-sm mt-2">
                    Framework injects IOrganizationService, ITracingService, and your custom services automatically.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-primary-500/20 p-2 rounded">
                      <Code2 size={20} className="text-primary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Registration as Code</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    All metadata in <code className="text-primary-400">RegisterPluginStep</code>
                  </p>
                  <p className="text-slate-400 text-sm mt-2">
                    Extracted at build time. Deployed automatically. No Plugin Registration Tool!
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-lg border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-secondary-500/20 p-2 rounded">
                      <TestTube size={20} className="text-secondary-400" />
                    </div>
                    <h4 className="font-semibold text-white text-lg">Test Like Production</h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    XrmMockup reads registration metadata
                  </p>
                  <p className="text-slate-400 text-sm mt-2">
                    Call _orgService.Create()—plugin executes automatically with full DI support.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-bold mb-6 text-center gradient-text">What We Explicitly Avoid</h3>
              <p className="text-slate-300 text-center mb-6">
                These are common approaches that we intentionally avoid in favor of the modern, code-first methodology:
              </p>

              <div className="space-y-4">
                <AvoidedApproach
                  title="Plugin Registration Tool (PRT)"
                  reasons={[
                    'Manual, error-prone process requiring point-and-click operations',
                    'No version control - changes aren\'t tracked in source code',
                    'Can\'t be code reviewed - registration happens outside the development workflow',
                    'Difficult to replicate across environments consistently',
                    'No compile-time validation of plugin steps',
                    'Registration metadata lives in Dataverse instead of alongside your code'
                  ]}
                />

                <AvoidedApproach
                  title="IPlugin Interface with Execute() Override"
                  reasons={[
                    'Forces all plugin logic into a single Execute method, creating monolithic code',
                    'No built-in dependency injection support',
                    'Manual service provider resolution adds boilerplate',
                    'Difficult to separate infrastructure concerns from business logic',
                    'Testing requires mocking the entire plugin execution context',
                    'Poor separation of concerns - registration and logic mixed together'
                  ]}
                />

                <AvoidedApproach
                  title="Storing Plugin Configuration in Dataverse UI"
                  reasons={[
                    'Configuration changes aren\'t tracked in version control',
                    'No audit trail for who changed what and when',
                    'Can\'t diff configuration changes in pull requests',
                    'Difficult to promote configuration across environments',
                    'Risk of configuration drift between environments',
                    'Manual export/import process is error-prone'
                  ]}
                />

                <AvoidedApproach
                  title="Testing Only in Dataverse Environment"
                  reasons={[
                    'Slow feedback loop - must deploy to test',
                    'Difficult to test edge cases and error conditions',
                    'Can\'t easily run tests in CI/CD pipeline',
                    'Debugging requires remote debugging or extensive logging',
                    'Pollutes test environment with test data',
                    'Expensive in time and cloud costs'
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
                The comprehensive framework for modern Dataverse plugin development. Provides dependency injection, automated registration, local testing, and Azure integration.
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

export default Plugins;
