import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FileCode, Layers, CheckSquare, Sparkles } from 'lucide-react';

const FormScripts: React.FC = () => {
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
              TypeScript-First <span className="gradient-text">Form Scripts</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Build form scripts with full type safety, intellisense, and modern TypeScript development patterns.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <FileCode className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Environment-Specific Types</h3>
              <p className="text-slate-400">Generated TypeScript definitions specific to your Dataverse environment's forms, fields, and entities.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Layers className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Modern Build Tools</h3>
              <p className="text-slate-400">Use Webpack, ESBuild, or Vite to bundle modern TypeScript code into browser-compatible web resources.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <CheckSquare className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Type-Safe Queries</h3>
              <p className="text-slate-400">Query Dataverse with strongly-typed XrmQuery that provides compile-time validation and intellisense.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Sparkles className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Automated Deployment</h3>
              <p className="text-slate-400">Automatically bundle and deploy web resources as part of your CI/CD pipeline.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Modern Development Workflow
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Form Context Types</h3>
                <p className="mb-3">Get strongly-typed form contexts for every form in your solution:</p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Intellisense for all fields, tabs, and sections on a form</li>
                  <li className="list-disc">Compile-time errors when accessing non-existent fields</li>
                  <li className="list-disc">Type-safe event handlers for form events</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">XrmQuery for Type-Safe Retrieval</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">LINQ-like syntax for querying Dataverse from client-side</li>
                  <li className="list-disc">Full intellisense on entity names and fields</li>
                  <li className="list-disc">Strongly-typed filter conditions and select statements</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Code Agent Friendly</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">All form scripts in source control with clear organization</li>
                  <li className="list-disc">Shared utility functions and reusable components</li>
                  <li className="list-disc">Easy navigation with folder structure matching entities</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Linting & Static Analysis</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">ESLint rules specific to Dataverse form development</li>
                  <li className="list-disc">Catch common mistakes before deployment</li>
                  <li className="list-disc">Enforce team coding standards automatically</li>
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
            <div className="space-y-6">
              <div className="bg-slate-800 p-8 rounded-xl">
                <h3 className="text-2xl font-semibold mb-4">
                  <span className="gradient-text">XrmDefinitelyTyped</span>
                </h3>
                <p className="text-slate-300 mb-6">
                  Generate TypeScript definitions for your Dataverse environment, including forms, entities, and option sets.
                </p>
                <a
                  href="https://github.com/delegateas/XrmDefinitelyTyped"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  View on GitHub
                </a>
              </div>

              <div className="bg-slate-800 p-8 rounded-xl">
                <h3 className="text-2xl font-semibold mb-4">
                  <span className="gradient-text">XrmBedrock</span>
                </h3>
                <p className="text-slate-300 mb-6">
                  Includes automated web resource deployment and bundling capabilities integrated with your build pipeline.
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

export default FormScripts;
