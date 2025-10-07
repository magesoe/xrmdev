import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Component, Palette, Box, Zap } from 'lucide-react';

const PCF: React.FC = () => {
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
              Modern <span className="gradient-text">PCF Components</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Build PowerApps Component Framework (PCF) controls with modern React, TypeScript, and streamlined development workflows.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Component className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">React Integration</h3>
              <p className="text-slate-400">Build PCF controls using React with modern hooks, state management, and component patterns.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Palette className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Modern UI Libraries</h3>
              <p className="text-slate-400">Leverage Fluent UI, Material UI, or any modern UI library in your PCF components.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Box className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Type-Safe Development</h3>
              <p className="text-slate-400">Full TypeScript support with strongly-typed property bags and context objects.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Zap className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Development Loop</h3>
              <p className="text-slate-400">Hot reload during development and automated testing before deployment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Development Best Practices
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Component Architecture</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Separate PCF wrapper from React component logic</li>
                  <li className="list-disc">Create reusable React components that can be tested independently</li>
                  <li className="list-disc">Keep PCF lifecycle methods thin, delegate to React</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Testing Strategy</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Unit test React components with Jest and React Testing Library</li>
                  <li className="list-disc">Integration test PCF lifecycle with mock context</li>
                  <li className="list-disc">Visual regression testing for UI consistency</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Performance Optimization</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Bundle optimization to minimize control load time</li>
                  <li className="list-disc">Code splitting for large components</li>
                  <li className="list-disc">Lazy loading of heavy dependencies</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Debugging & Development</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Use PCF test harness for rapid local development</li>
                  <li className="list-disc">Browser DevTools for debugging React components</li>
                  <li className="list-disc">Source maps for debugging bundled code</li>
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
                  <span className="gradient-text">Microsoft PCF CLI</span>
                </h3>
                <p className="text-slate-300 mb-6">
                  Official tooling for creating, testing, and deploying PCF components with TypeScript support.
                </p>
                <a
                  href="https://learn.microsoft.com/power-apps/developer/component-framework/overview"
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
                  Automated PCF deployment integrated with solution management and CI/CD pipelines.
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

export default PCF;
