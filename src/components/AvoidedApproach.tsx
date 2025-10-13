import React, { useState } from 'react';
import { ChevronDown, ChevronRight, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AvoidedApproachProps {
  title: string;
  reasons: string[];
}

const AvoidedApproach: React.FC<AvoidedApproachProps> = ({ title, reasons }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-slate-900/50 rounded-lg border border-slate-700 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="bg-red-500/20 p-2 rounded">
            <XCircle size={20} className="text-red-400" />
          </div>
          <h4 className="font-semibold text-white text-left">{title}</h4>
        </div>
        {isOpen ? (
          <ChevronDown size={20} className="text-slate-400" />
        ) : (
          <ChevronRight size={20} className="text-slate-400" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-5 py-4 border-t border-slate-700 bg-slate-950/30">
              <ul className="space-y-2">
                {reasons.map((reason, idx) => (
                  <li key={idx} className="flex items-start text-slate-300 text-sm">
                    <span className="text-red-400 mr-3 mt-1">✗</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AvoidedApproach;
