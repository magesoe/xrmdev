import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, CheckCircle, Zap, TestTube } from 'lucide-react';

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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Shift-Left: <span className="gradient-text">Early Error Detection</span>
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Static Analysis</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Roslyn analyzers catch common plugin mistakes at compile time</li>
                  <li className="list-disc">Custom analyzers enforce architectural patterns and best practices</li>
                  <li className="list-disc">Code fixes automatically resolve common issues</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Comprehensive Testing</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Unit tests with full mocking support for IOrganizationService</li>
                  <li className="list-disc">Integration tests that exercise plugins end-to-end locally</li>
                  <li className="list-disc">Data templates for consistent test data</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Modern .NET Features</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Write with latest C# language features and .NET libraries</li>
                  <li className="list-disc">ILRepack compiles everything down to .NET Framework 4.6.2</li>
                  <li className="list-disc">Enjoy modern development experience without runtime limitations</li>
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
