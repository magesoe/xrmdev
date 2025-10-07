import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Bot, TrendingUp, Activity, Code2 } from 'lucide-react';

const principles = [
  {
    icon: <Bot size={32} />,
    title: 'Code Agent Friendly',
    description: 'Everything lives in source code with clean folder structures and minimal boilerplate.',
    benefits: [
      'AI agents can easily navigate and understand your codebase',
      'Clear slices for where things belong',
      'Abstractions that reduce code complexity',
      'Version control for complete traceability'
    ]
  },
  {
    icon: <TrendingUp size={32} />,
    title: 'Shift-Left',
    description: 'Catch errors as early in the development loop as possible.',
    benefits: [
      'Compile-time errors instead of runtime failures',
      'Extensive static analyzers catch mistakes before deployment',
      'Strongly-typed entities, messages, and APIs',
      'Local testing without deploying to Dataverse'
    ]
  },
  {
    icon: <Activity size={32} />,
    title: 'Shift-Right',
    description: 'Comprehensive telemetry enables proactive maintenance and rapid issue resolution.',
    benefits: [
      'Distributed tracing across Dataverse and Azure',
      'Proactive alerts before users report issues',
      'Easy path from telemetry to test case',
      'Performance metrics for optimization'
    ]
  },
  {
    icon: <Code2 size={32} />,
    title: 'Modern .NET & TypeScript',
    description: 'Use latest language features even when targeting .NET Framework 4.6.2 and JavaScript.',
    benefits: [
      'Write with modern C# and .NET libraries',
      'TypeScript-first for form scripts and PCF',
      'Compiled down to legacy targets automatically',
      'Great developer experience with modern tools'
    ]
  }
];

const PrincipleCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
  index: number;
}> = ({ icon, title, description, benefits, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border border-slate-800 hover:border-primary-500/50 transition-all"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="bg-primary-500/20 p-4 rounded-lg w-fit mb-6">
        <div className="text-primary-400">{icon}</div>
      </div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-slate-300 mb-6 leading-relaxed">{description}</p>
      <ul className="space-y-3">
        {benefits.map((benefit, idx) => (
          <li key={idx} className="flex items-start text-slate-400">
            <span className="text-primary-500 mr-3 mt-1">•</span>
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const CorePrinciples: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="principles" className="py-20 bg-slate-900/50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          ref={ref}
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Core <span className="gradient-text">Principles</span>
          </h2>
          <p className="text-xl text-slate-300">
            Four foundational principles that define modern Dataverse development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {principles.map((principle, index) => (
            <PrincipleCard
              key={index}
              icon={principle.icon}
              title={principle.title}
              description={principle.description}
              benefits={principle.benefits}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CorePrinciples;
