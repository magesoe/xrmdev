import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Workflow, Shield, Code, Database } from 'lucide-react';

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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Best Practices
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Code-First Definition</h3>
                <p className="mb-3">Define Custom APIs directly in code with attributes that specify parameters, binding, and privileges:</p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Request and response parameters defined as strongly-typed classes</li>
                  <li className="list-disc">Automatic entity binding configuration</li>
                  <li className="list-disc">Declarative privilege and security settings</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Separation of Concerns</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Keep API interface separate from business logic implementation</li>
                  <li className="list-disc">Use dependency injection for testable services</li>
                  <li className="list-disc">Version your API contracts independently</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Client Code Generation</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Generate TypeScript client code from Custom API definitions</li>
                  <li className="list-disc">Ensure type safety across frontend and backend</li>
                  <li className="list-disc">Keep client and server contracts in sync automatically</li>
                </ul>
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
