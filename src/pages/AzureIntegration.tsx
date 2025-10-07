import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Cloud, Lock, Zap, Share2 } from 'lucide-react';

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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Integration Patterns
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Queue-Based Communication</h3>
                <p className="mb-3">Use Azure Storage Queues or Service Bus for asynchronous communication:</p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Plugins send messages to queues for background processing</li>
                  <li className="list-disc">Azure Functions triggered by queue messages</li>
                  <li className="list-disc">Loose runtime coupling allows independent scaling</li>
                  <li className="list-disc">Shared message types ensure compile-time safety</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Direct API Calls</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Azure Functions expose HTTP APIs consumed by plugins</li>
                  <li className="list-disc">Managed identity authentication from Dataverse to Azure</li>
                  <li className="list-disc">Strongly-typed client code generated from API contracts</li>
                  <li className="list-disc">Ideal for synchronous operations requiring immediate response</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Event-Driven Architecture</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Use Azure Event Grid for publishing domain events</li>
                  <li className="list-disc">Multiple subscribers can react to Dataverse changes</li>
                  <li className="list-disc">Build reactive, scalable microservices architecture</li>
                  <li className="list-disc">Event sourcing patterns for audit and replay</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Data Synchronization</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Azure Data Factory for ETL/ELT pipelines</li>
                  <li className="list-disc">Synapse Link for near-realtime analytics</li>
                  <li className="list-disc">Azure SQL or Cosmos DB for complementary data stores</li>
                  <li className="list-disc">Change tracking and incremental synchronization</li>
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
