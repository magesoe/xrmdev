import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Database, GitBranch, Shield, FileSearch } from 'lucide-react';
import AvoidedApproach from '../components/AvoidedApproach';

const DataModel: React.FC = () => {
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
              Code-First <span className="gradient-text">Data Model</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Define your Dataverse data model in code with version control, code review, and automated schema deployment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <GitBranch className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Source Controlled Schema</h3>
              <p className="text-slate-400">Define entities, fields, and relationships in code, tracked in version control for full history and traceability.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Database className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Automated Deployment</h3>
              <p className="text-slate-400">Schema changes are automatically deployed to Dataverse as part of your CI/CD pipeline.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <Shield className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Schema Validation</h3>
              <p className="text-slate-400">Static analysis validates schema definitions before deployment, catching errors early.</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800">
              <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4">
                <FileSearch className="text-primary-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Code Agent Navigation</h3>
              <p className="text-slate-400">Clear folder structure makes it easy to find and modify schema definitions for AI agents and developers.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Schema Management Approaches
            </h2>
            <div className="space-y-6 text-slate-300">
              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Solution Files</h3>
                <p className="mb-3">Use Dataverse solution files in source control:</p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Export solutions as unmanaged and commit to repository</li>
                  <li className="list-disc">Use Power Platform CLI for automated solution management</li>
                  <li className="list-disc">Merge conflicts can be resolved in XML solution files</li>
                  <li className="list-disc">Challenges: Large XML files, difficult to review changes</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Declarative Schema Definition</h3>
                <p className="mb-3">Define schema in human-readable format (JSON, YAML, C#):</p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Clear, reviewable schema definitions</li>
                  <li className="list-disc">Generate Dataverse schema from code definitions</li>
                  <li className="list-disc">Diffing and reviewing changes is straightforward</li>
                  <li className="list-disc">Automated early-bound class generation from schema</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Migration-Based Approach</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Create migration scripts for schema changes (similar to Entity Framework)</li>
                  <li className="list-disc">Version migrations for rollback and forward compatibility</li>
                  <li className="list-disc">Track which migrations have been applied to each environment</li>
                  <li className="list-disc">Ideal for complex, multi-step schema changes</li>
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
                <h3 className="text-xl font-semibold mb-3 text-white">Version Control Everything</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Entities, fields, relationships, and option sets</li>
                  <li className="list-disc">Forms, views, and dashboards</li>
                  <li className="list-disc">Security roles and field-level security</li>
                  <li className="list-disc">Business rules and calculated fields</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Automated Early-Bound Generation</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Generate C# early-bound classes from schema automatically</li>
                  <li className="list-disc">Generate TypeScript types for client-side development</li>
                  <li className="list-disc">Keep generated files in sync with schema changes</li>
                  <li className="list-disc">Run generation as part of build pipeline</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-white">Code Review Schema Changes</h3>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Treat schema changes like code changes with pull requests</li>
                  <li className="list-disc">Review for naming conventions and data model best practices</li>
                  <li className="list-disc">Validate that required fields and relationships are correct</li>
                  <li className="list-disc">Consider impact on existing data and code</li>
                </ul>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-2xl font-bold mb-6 text-center gradient-text">What We Explicitly Avoid</h3>
              <p className="text-slate-300 text-center mb-6">
                These are common approaches that we intentionally avoid in favor of code-first schema management:
              </p>

              <div className="space-y-4">
                <AvoidedApproach
                  title="Manual Schema Creation via Maker Portal"
                  reasons={[
                    'Clickops approach with no version control',
                    'Changes aren\'t tracked or auditable',
                    'No way to review schema changes before they\'re applied',
                    'Difficult to replicate schema across environments',
                    'Easy to create inconsistencies between environments',
                    'Schema changes happen separately from code changes'
                  ]}
                />

                <AvoidedApproach
                  title="Clickops for Entity and Field Creation"
                  reasons={[
                    'Time-consuming manual process for each environment',
                    'Prone to human error and typos',
                    'No automated validation of naming conventions',
                    'Can\'t be code reviewed or approved',
                    'Documentation separate from implementation',
                    'Multiple clicks required for simple changes'
                  ]}
                />

                <AvoidedApproach
                  title="No Version Control for Schema"
                  reasons={[
                    'No history of schema changes over time',
                    'Can\'t identify who made changes or why',
                    'Impossible to roll back schema changes easily',
                    'No way to correlate schema changes with code changes',
                    'Difficult to understand evolution of data model',
                    'Lost context when developer leaves team'
                  ]}
                />

                <AvoidedApproach
                  title="Exporting Solutions Only for Deployment"
                  reasons={[
                    'Solution export happens after changes are made',
                    'Large XML files difficult to review and diff',
                    'Merge conflicts in solution files are painful',
                    'Schema is defined by clicking, not by code',
                    'Generated XML is not human-friendly',
                    'Solution files include more than just schema'
                  ]}
                />

                <AvoidedApproach
                  title="Manual Early-Bound Class Generation"
                  reasons={[
                    'Time-consuming process that developers forget',
                    'Generated classes quickly become out of sync',
                    'No trigger to regenerate when schema changes',
                    'Leads to runtime errors from stale type definitions',
                    'Manual process doesn\'t scale with team size',
                    'Easy to commit outdated generated files'
                  ]}
                />

                <AvoidedApproach
                  title="Schema Changes Without Code Review"
                  reasons={[
                    'Missing opportunity to validate naming conventions',
                    'Can\'t review for best practices and patterns',
                    'No discussion of impact on existing data',
                    'Team not aware of schema changes',
                    'Missed opportunity to catch mistakes early',
                    'Schema quality depends on individual knowledge'
                  ]}
                />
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
                  Official command-line tool for solution management, schema deployment, and environment operations.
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
                  <span className="gradient-text">XrmBedrock</span>
                </h3>
                <p className="text-slate-300 mb-6">
                  Automated early-bound generation and solution deployment integrated with your development workflow.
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

export default DataModel;
