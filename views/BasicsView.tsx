import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, BrainCircuit, Workflow, ChevronDown, ChevronUp } from 'lucide-react';
import { ViewState } from '../types';

interface BasicsViewProps {
  mode: ViewState.BASICS | ViewState.AGENTS_VS_WORKFLOWS;
}

const BasicsView: React.FC<BasicsViewProps> = ({ mode }) => {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(0);

  if (mode === ViewState.BASICS) {
    const lessons = [
      {
        title: "What is Workflow Automation?",
        content: "Workflow automation refers to the design, execution, and automation of processes based on workflow rules where human tasks, data, or files are routed between people or systems based on pre-defined business rules."
      },
      {
        title: "Identifying Repetitive Tasks",
        content: "Ideal candidates for automation are tasks that are: 1. Repetitive (done daily/weekly), 2. Rules-based (if X then Y), 3. High volume, and 4. Prone to human error. Examples include data entry, email filtering, and report generation."
      },
      {
        title: "Why Automate?",
        content: "Automation frees up time for high-value creative work, reduces errors, ensures consistency, and provides scalability without increasing headcount linearly."
      }
    ];

    return (
      <div className="p-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-white">Workflow Automation Basics</h2>
        <div className="space-y-4">
          {lessons.map((lesson, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setActiveAccordion(activeAccordion === idx ? null : idx)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-800 transition-colors"
              >
                <span className="font-semibold text-lg text-slate-200">{lesson.title}</span>
                {activeAccordion === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {activeAccordion === idx && (
                <div className="p-4 pt-0 text-slate-400 border-t border-slate-700/50 mt-2">
                  {lesson.content}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-12 bg-slate-900 border border-slate-700 p-6 rounded-2xl">
          <h3 className="text-xl font-bold mb-4">Quick Check: Is it automatable?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-emerald-900/20 border border-emerald-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2 text-emerald-400 font-bold">
                <CheckCircle2 size={18} /> Yes
              </div>
              <ul className="text-sm text-slate-400 list-disc ml-4 space-y-1">
                <li>Sending weekly report emails</li>
                <li>Copying leads from form to CRM</li>
                <li>Posting blog posts to social media</li>
              </ul>
            </div>
            <div className="p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2 text-red-400 font-bold">
                <XCircle size={18} /> No
              </div>
              <ul className="text-sm text-slate-400 list-disc ml-4 space-y-1">
                <li>Resolving complex customer complaints</li>
                <li>Designing a new marketing strategy</li>
                <li>Conducting a job interview</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Agents vs Workflows
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-2 text-white">AI Agents vs. Workflows</h2>
      <p className="text-slate-400 mb-12">Understanding the shift from deterministic automation to probabilistic reasoning.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Workflow Side */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-slate-800 border border-slate-700 rounded-2xl p-6"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
              <Workflow size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Standard Workflow</h3>
              <span className="text-xs text-blue-400 uppercase tracking-wider font-bold">Deterministic</span>
            </div>
          </div>

          <div className="space-y-4 text-slate-300">
            <p>
              <strong className="text-white">Definition:</strong> A sequence of pre-defined steps. If X happens, do Y.
            </p>
            <p>
              <strong className="text-white">Best for:</strong> Predictable, repeatable tasks with structured data.
            </p>
            <div className="bg-slate-900/50 p-4 rounded-lg font-mono text-sm border border-slate-700">
              <span className="text-purple-400">Trigger:</span> New Email<br/>
              <span className="text-slate-500">↓</span><br/>
              <span className="text-blue-400">Action:</span> Save Attachment to Drive<br/>
              <span className="text-slate-500">↓</span><br/>
              <span className="text-blue-400">Action:</span> Slack Notification
            </div>
            <div className="p-4 bg-blue-900/10 border border-blue-500/20 rounded-lg mt-4">
              <p className="text-sm text-blue-200">
                "I will do exactly what you told me to do, every single time."
              </p>
            </div>
          </div>
        </motion.div>

        {/* Agent Side */}
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-slate-800 border border-slate-700 rounded-2xl p-6"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
              <BrainCircuit size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">AI Agent</h3>
              <span className="text-xs text-purple-400 uppercase tracking-wider font-bold">Probabilistic</span>
            </div>
          </div>

          <div className="space-y-4 text-slate-300">
            <p>
              <strong className="text-white">Definition:</strong> An autonomous system that uses an LLM to reason, plan, and execute tasks to achieve a goal.
            </p>
            <p>
              <strong className="text-white">Best for:</strong> Ambiguous tasks requiring decision making or handling unstructured data.
            </p>
            <div className="bg-slate-900/50 p-4 rounded-lg font-mono text-sm border border-slate-700">
              <span className="text-purple-400">Goal:</span> "Research competitor pricing"<br/>
              <span className="text-slate-500">↓</span><br/>
              <span className="text-pink-400">Thinking:</span> "I need to search Google, visit 3 sites, extract prices, and summarize."<br/>
              <span className="text-slate-500">↓</span><br/>
              <span className="text-blue-400">Action:</span> Executing Tools dynamically
            </div>
            <div className="p-4 bg-purple-900/10 border border-purple-500/20 rounded-lg mt-4">
              <p className="text-sm text-purple-200">
                "I will figure out the best way to achieve the goal you gave me."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BasicsView;