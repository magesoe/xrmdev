import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Cloud, GitBranch, RefreshCw, Shield } from 'lucide-react';

const EnvironmentManagement: React.FC = () => {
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
              Automated <span className="gradient-text">Environment Management</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Manage Dataverse environments with infrastructure as code, automated deployments, and consistent configuration.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Cloud className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Infrastructure as Code</h3>
              <p className="text-slate-400">Define environment configuration in code using Terraform, Bicep, or PowerShell for version-controlled infrastructure.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <GitBranch className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">CI/CD Pipelines</h3>
              <p className="text-slate-400">Automated deployment pipelines that promote solutions from dev through test to production environments.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <RefreshCw className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Environment Refresh</h3>
              <p className="text-slate-400">Quickly spin up new development environments or refresh existing ones from production snapshots.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Shield className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Configuration Management</h3>
              <p className="text-slate-400">Environment-specific configuration stored separately from code with secure secret management.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Environment Lifecycle
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Development Environments</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Each developer has isolated environment for local development</li>
                  <li className="list-disc">Quickly provision new environments with consistent configuration</li>
                  <li className="list-disc">Automated deployment of latest code and schema changes</li>
                  <li className="list-disc">Disposable environments that can be recreated as needed</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Integration & Testing</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Shared integration environment for continuous integration testing</li>
                  <li className="list-disc">Automated test execution after each deployment</li>
                  <li className="list-disc">QA environment mirroring production configuration</li>
                  <li className="list-disc">Performance testing in environment sized like production</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Staging & Production</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Staging environment for final pre-production validation</li>
                  <li className="list-disc">Blue-green or canary deployment strategies for production</li>
                  <li className="list-disc">Automated rollback on deployment failure</li>
                  <li className="list-disc">Production configuration stored securely with access controls</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Best Practices
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Solution Layering</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Separate solutions for different components and teams</li>
                  <li className="list-disc">Base solution with core entities and shared components</li>
                  <li className="list-disc">Feature solutions that build on the base</li>
                  <li className="list-disc">Clear dependency management between solutions</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Deployment Automation</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Use Azure DevOps, GitHub Actions, or similar for CI/CD</li>
                  <li className="list-disc">Automated pre-deployment validation and testing</li>
                  <li className="list-disc">Post-deployment smoke tests to verify success</li>
                  <li className="list-disc">Deployment approvals and gates for production</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Configuration as Code</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Environment variables and connection strings in configuration files</li>
                  <li className="list-disc">Secrets managed in Azure Key Vault or similar</li>
                  <li className="list-disc">Environment-specific settings overlaid on base configuration</li>
                  <li className="list-disc">No hardcoded URLs or environment-specific values in code</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Data Management</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Configuration data exported and deployed with solutions</li>
                  <li className="list-disc">Test data generated consistently for non-production environments</li>
                  <li className="list-disc">Production data sanitized when copied to lower environments</li>
                  <li className="list-disc">Data migration scripts for schema changes affecting data</li>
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
                  <span className="gradient-text">Power Platform CLI</span>
                </h3>
                <p className="text-slate-300 mb-6">
                  Command-line tools for environment creation, solution deployment, and administration tasks.
                </p>
                <a
                  href="https://learn.microsoft.com/power-platform/developer/cli/introduction"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  View Documentation
                </a>
              </div>

              <div className="bg-slate-800 p-8 rounded-xl">
                <h3 className="text-2xl font-semibold mb-4">
                  <span className="gradient-text">Azure DevOps / GitHub Actions</span>
                </h3>
                <p className="text-slate-300 mb-6">
                  CI/CD platform with Microsoft-provided tasks for Power Platform deployments.
                </p>
                <a
                  href="https://learn.microsoft.com/power-platform/alm/devops-build-tools"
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
                  Integrated solution management with automated deployment of plugins, Azure Functions, and web resources.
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
        </div>
      </section>
    </div>
  );
};

export default EnvironmentManagement;
