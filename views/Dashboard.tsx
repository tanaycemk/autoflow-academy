import React from 'react';
import { ViewState } from '../types';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Target, MousePointerClick, FileText, ShieldCheck } from 'lucide-react';

interface DashboardProps {
  setView: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  const modules = [
    { 
      id: ViewState.BASICS, 
      title: 'Automation Basics', 
      desc: 'Understand repetitive tasks and workflow fundamentals.',
      icon: <Zap className="text-yellow-400" />,
      color: 'from-yellow-500/20 to-orange-500/20',
      border: 'border-yellow-500/30'
    },
    { 
      id: ViewState.AGENTS_VS_WORKFLOWS, 
      title: 'Agents vs Workflows', 
      desc: 'Learn the distinction between deterministic flows and AI agents.',
      icon: <Target className="text-blue-400" />,
      color: 'from-blue-500/20 to-cyan-500/20',
      border: 'border-blue-500/30'
    },
    { 
      id: ViewState.N8N_BUILDER, 
      title: 'n8n Playground', 
      desc: 'Build hands-on workflows with triggers and nodes.',
      icon: <MousePointerClick className="text-red-400" />,
      color: 'from-red-500/20 to-pink-500/20',
      border: 'border-red-500/30'
    },
    { 
      id: ViewState.JOB_AUTOMATION, 
      title: 'Job Search Auto', 
      desc: 'Automate LinkedIn searches, resumes, and HeyGen videos.',
      icon: <FileText className="text-emerald-400" />,
      color: 'from-emerald-500/20 to-teal-500/20',
      border: 'border-emerald-500/30'
    },
    { 
      id: ViewState.BEST_PRACTICES, 
      title: 'Best Practices', 
      desc: 'Master error handling and node optimization.',
      icon: <ShieldCheck className="text-purple-400" />,
      color: 'from-purple-500/20 to-indigo-500/20',
      border: 'border-purple-500/30'
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
          Welcome to AutoFlow Academy
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl">
          Your interactive guide to mastering workflow automation. Start your journey from basics to building complex AI-powered job search agents.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module, index) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setView(module.id)}
            className={`
              group relative overflow-hidden rounded-2xl p-6 cursor-pointer
              bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-slate-600
              transition-all duration-300 hover:shadow-2xl
            `}
          >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            
            <div className="relative z-10">
              <div className={`
                w-12 h-12 rounded-xl mb-4 flex items-center justify-center
                bg-slate-900/50 border ${module.border}
              `}>
                {module.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white/90">
                {module.title}
              </h3>
              
              <p className="text-slate-400 text-sm mb-6 group-hover:text-slate-300">
                {module.desc}
              </p>

              <div className="flex items-center text-sm font-medium text-orange-400 group-hover:text-orange-300 group-hover:translate-x-2 transition-all">
                Start Module <ArrowRight size={16} className="ml-1" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;