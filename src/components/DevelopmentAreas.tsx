import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import {
  Code2,
  Workflow,
  FileCode,
  Component,
  Database,
  Layout,
  Cloud,
  Activity,
  GitBranch,
  ArrowRight
} from 'lucide-react';

const developmentAreas = [
  {
    icon: <Code2 size={28} />,
    title: 'Plugins',
    description: 'Build Dataverse plugins with modern .NET patterns, dependency injection, and comprehensive testing.',
    path: '/plugins',
    tags: ['C#', 'Testing', 'DI']
  },
  {
    icon: <Workflow size={28} />,
    title: 'Custom APIs',
    description: 'Create strongly-typed Custom APIs with automated registration and type-safe parameters.',
    path: '/custom-apis',
    tags: ['Type Safety', 'Security', 'Testing']
  },
  {
    icon: <FileCode size={28} />,
    title: 'Form Scripts',
    description: 'TypeScript-first development with environment-specific types and modern build tools.',
    path: '/form-scripts',
    tags: ['TypeScript', 'XrmQuery', 'Types']
  },
  {
    icon: <Component size={28} />,
    title: 'PCF Components',
    description: 'Build PowerApps Component Framework controls with React and modern UI libraries.',
    path: '/pcf',
    tags: ['React', 'TypeScript', 'UI']
  },
  {
    icon: <Database size={28} />,
    title: 'Data Model',
    description: 'Define your schema in code with version control, automated deployment, and validation.',
    path: '/data-model',
    tags: ['Schema', 'IaC', 'Validation']
  },
  {
    icon: <Layout size={28} />,
    title: 'Forms & Views',
    description: 'Manage forms and views as code with automated deployment and change tracking.',
    path: '/data-model#forms-views',
    tags: ['Configuration', 'Source Control']
  },
  {
    icon: <Cloud size={28} />,
    title: 'Azure Integration',
    description: 'Seamless integration with Azure Functions, Storage, and Service Bus using managed identities.',
    path: '/azure-integration',
    tags: ['Azure', 'Security', 'Serverless']
  },
  {
    icon: <Activity size={28} />,
    title: 'Telemetry',
    description: 'Comprehensive telemetry for proactive maintenance and rapid issue resolution.',
    path: '/telemetry',
    tags: ['Monitoring', 'Alerts', 'Insights']
  },
  {
    icon: <GitBranch size={28} />,
    title: 'Environment Management',
    description: 'Automate environment lifecycle with CI/CD pipelines and infrastructure as code.',
    path: '/environment-management',
    tags: ['DevOps', 'IaC', 'CI/CD']
  }
];

const AreaCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  path: string;
  tags: string[];
  index: number;
}> = ({ icon, title, description, path, tags, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link to={path} className="block h-full">
        <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800 hover:border-primary-500 transition-all h-full flex flex-col group hover:scale-105 duration-300">
          <div className="bg-primary-500/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-primary-500/30 transition-colors">
            <div className="text-primary-400">{icon}</div>
          </div>
          <h3 className="text-xl font-semibold mb-2 flex items-center justify-between">
            {title}
            <ArrowRight className="text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
          </h3>
          <p className="text-slate-400 mb-4 flex-grow">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs px-2 py-1 bg-primary-500/10 text-primary-400 rounded-full border border-primary-500/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const DevelopmentAreas: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="areas" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Development <span className="gradient-text">Areas</span>
          </h2>
          <p className="text-xl text-slate-300">
            Explore modern approaches to each aspect of Dataverse development with comprehensive guides, tools, and best practices.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {developmentAreas.map((area, index) => (
            <AreaCard
              key={index}
              icon={area.icon}
              title={area.title}
              description={area.description}
              path={area.path}
              tags={area.tags}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DevelopmentAreas;
