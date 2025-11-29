import React from 'react';
import { ShieldAlert, Split, RefreshCw, Eye } from 'lucide-react';

const BestPractices: React.FC = () => {
  const practices = [
    {
      title: "Error Handling & Fallbacks",
      icon: <ShieldAlert className="text-red-400" size={24} />,
      desc: "Always assume services will fail. In n8n, use the 'Error Trigger' node or set 'Continue On Fail' to true on critical nodes.",
      code: "Try {\n  Run Agent\n} Catch (e) {\n  Send Admin Alert\n}"
    },
    {
      title: "Keep Workflows Atomic",
      icon: <Split className="text-blue-400" size={24} />,
      desc: "Don't build one giant workflow. Split them into sub-workflows (or use 'Execute Workflow' node) for better maintainability and debugging.",
      code: "Main Flow -> Sub-Flow A (Enrichment) -> Sub-Flow B (Salesforce)"
    },
    {
      title: "Rate Limiting & Throttling",
      icon: <RefreshCw className="text-orange-400" size={24} />,
      desc: "When looping through 1000s of rows, respect API limits. Use the 'Split in Batches' node in n8n and add a 'Wait' node.",
      code: "Items[] -> Split(10) -> HTTP Request -> Wait(1s) -> Loop"
    },
    {
      title: "Logging & Observability",
      icon: <Eye className="text-emerald-400" size={24} />,
      desc: "You can't fix what you can't see. Log key events to a persistent store (Google Sheets, Airtable, or Logger) especially for AI agents that might hallucinate.",
      code: "Agent Output -> Save to 'Audit_Log' Table"
    }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-white">Workflow Design Best Practices</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {practices.map((practice, idx) => (
          <div key={idx} className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:bg-slate-800/80 transition-colors">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-700">
                {practice.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{practice.title}</h3>
              </div>
            </div>
            
            <p className="text-slate-400 mb-6 min-h-[60px]">
              {practice.desc}
            </p>

            <div className="bg-black/40 rounded-lg p-4 border border-slate-700/50">
              <pre className="font-mono text-sm text-slate-300 overflow-x-auto whitespace-pre-wrap">
                {practice.code}
              </pre>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-gradient-to-r from-orange-500/10 to-pink-500/10 border border-orange-500/20 rounded-2xl text-center">
        <h3 className="text-2xl font-bold text-white mb-4">Ready to Automate?</h3>
        <p className="text-slate-400 max-w-2xl mx-auto mb-6">
          You've explored the basics, compared agents vs. workflows, played with the builder, and ran your first job search automation.
        </p>
        <button className="px-8 py-3 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-200 transition-colors">
          Start Building in n8n
        </button>
      </div>
    </div>
  );
};

export default BestPractices;