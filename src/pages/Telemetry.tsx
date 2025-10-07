import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Activity, BarChart, Bell, Bug } from 'lucide-react';

const Telemetry: React.FC = () => {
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
              Comprehensive <span className="gradient-text">Telemetry</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Shift-right with comprehensive telemetry that enables proactive maintenance and rapid issue resolution.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Activity className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Distributed Tracing</h3>
              <p className="text-slate-400">Trace requests across Dataverse plugins, Azure Functions, and external services for complete visibility.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <BarChart className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Performance Metrics</h3>
              <p className="text-slate-400">Track plugin execution times, query performance, and API call durations for optimization opportunities.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Bell className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Proactive Alerting</h3>
              <p className="text-slate-400">Get notified of issues before users report them with intelligent alerting and anomaly detection.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Bug className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Error Context</h3>
              <p className="text-slate-400">Capture rich error context including entity state, user information, and execution path for faster debugging.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Shift-Right Philosophy
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Comprehensive Logging</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Log structured data that can be easily queried and analyzed</li>
                  <li className="list-disc">Include correlation IDs to trace requests across services</li>
                  <li className="list-disc">Capture business context (entity IDs, user information, operation types)</li>
                  <li className="list-disc">Use Application Insights or similar for centralized log aggregation</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Telemetry-to-Test Pattern</h3>
                <p className="mb-3">Create test cases directly from production telemetry:</p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Capture failing requests with full input data</li>
                  <li className="list-disc">Generate integration tests from captured telemetry</li>
                  <li className="list-disc">Reproduce production issues locally with captured state</li>
                  <li className="list-disc">Build regression test suite from real-world scenarios</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Performance Monitoring</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Track plugin execution time and identify slow operations</li>
                  <li className="list-disc">Monitor Azure Function cold starts and execution duration</li>
                  <li className="list-disc">Identify N+1 query patterns and inefficient data access</li>
                  <li className="list-disc">Set performance budgets and alert when exceeded</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Business Insights</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Track custom business metrics and KPIs</li>
                  <li className="list-disc">Monitor user behavior and feature usage</li>
                  <li className="list-disc">Identify patterns and trends in system usage</li>
                  <li className="list-disc">Support data-driven decision making</li>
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
              Implementation Approaches
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Azure Application Insights</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Native integration with Azure Functions</li>
                  <li className="list-disc">Plugin telemetry sent via ILogger or custom TelemetryClient</li>
                  <li className="list-disc">Distributed tracing across plugin and Azure boundaries</li>
                  <li className="list-disc">Rich query language (KQL) for log analysis</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Custom Telemetry Provider</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Implement ILogger or custom telemetry abstraction</li>
                  <li className="list-disc">Send telemetry to your preferred monitoring solution</li>
                  <li className="list-disc">Maintain consistent telemetry across all components</li>
                  <li className="list-disc">Easy to swap monitoring backends</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Dataverse Audit Logs</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Use for compliance and data change tracking</li>
                  <li className="list-disc">Supplement with custom telemetry for technical insights</li>
                  <li className="list-disc">Query audit logs for forensic analysis</li>
                  <li className="list-disc">Archive and retention for long-term compliance</li>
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
                  <span className="gradient-text">Azure Application Insights</span>
                </h3>
                <p className="text-slate-300 mb-6">
                  Comprehensive application performance management and monitoring solution with native Azure integration.
                </p>
                <a
                  href="https://learn.microsoft.com/azure/azure-monitor/app/app-insights-overview"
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
                  Built-in telemetry integration for plugins and Azure Functions with distributed tracing support.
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

export default Telemetry;
