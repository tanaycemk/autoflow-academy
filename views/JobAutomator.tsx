import React, { useState } from 'react';
import { generateJobAssets } from '../services/geminiService';
import { JobProfile, GeneratedContent } from '../types';
import { motion } from 'framer-motion';
import { Send, FileText, Video, Loader2, PlayCircle, ClipboardCopy } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const JobAutomator: React.FC = () => {
  const [profile, setProfile] = useState<JobProfile>({
    role: '',
    company: '',
    skills: '',
    experience: ''
  });
  const [result, setResult] = useState<GeneratedContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'cover' | 'video'>('cover');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.role || !profile.company) return;

    setLoading(true);
    try {
      const data = await generateJobAssets(profile);
      setResult(data);
    } catch (err) {
      alert("Failed to generate content. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto h-full overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Job Search Auto-Pilot</h2>
        <p className="text-slate-400">
          Simulate an advanced n8n workflow: Input job details, and let Gemini Agents generate your tailored assets and HeyGen video script.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="space-y-6">
          <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <span className="bg-orange-500 rounded-full w-6 h-6 flex items-center justify-center text-xs text-white">1</span>
              Job & Profile Details
            </h3>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Target Role</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Frontend Engineer"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                  value={profile.role}
                  onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. TechCorp Inc."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                  value={profile.company}
                  onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Key Skills (Comma separated)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. React, TypeScript, n8n, AI Agents"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
                  value={profile.skills}
                  onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Experience Highlight</label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Built a CRM that saved the team 20 hours/week..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all resize-none"
                  value={profile.experience}
                  onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold py-3 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                {loading ? "Running AI Agents..." : "Run Automation"}
              </button>
            </form>
          </div>
          
          {/* Debug/Log View to simulate n8n execution */}
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="bg-black/50 border border-slate-800 p-4 rounded-xl font-mono text-xs text-green-400 space-y-2"
            >
               <p>> Initializing workflow...</p>
               <p>> Webhook received job details.</p>
               <p>> Agent 1 (Gemini) analyzing profile...</p>
               <p className="animate-pulse">> Generating personalized assets...</p>
            </motion.div>
          )}
        </div>

        {/* Results Area */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden flex flex-col min-h-[500px]">
          {!result ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-8 text-center">
              <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mb-4">
                <BotIcon />
              </div>
              <p>Generated assets will appear here.</p>
            </div>
          ) : (
            <>
              <div className="flex border-b border-slate-700">
                <button
                  onClick={() => setActiveTab('cover')}
                  className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${activeTab === 'cover' ? 'bg-slate-700/50 text-white border-b-2 border-orange-500' : 'text-slate-400 hover:text-white'}`}
                >
                  <FileText size={16} /> Cover Letter
                </button>
                <button
                  onClick={() => setActiveTab('video')}
                  className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${activeTab === 'video' ? 'bg-slate-700/50 text-white border-b-2 border-orange-500' : 'text-slate-400 hover:text-white'}`}
                >
                  <Video size={16} /> Video Script (HeyGen)
                </button>
              </div>

              <div className="p-6 flex-1 overflow-y-auto">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-bold text-white">
                    {activeTab === 'cover' ? 'AI Generated Cover Letter' : 'HeyGen Video Script'}
                  </h4>
                  <button className="text-slate-400 hover:text-white" title="Copy">
                    <ClipboardCopy size={18} />
                  </button>
                </div>

                <div className="prose prose-invert prose-sm max-w-none">
                  {activeTab === 'cover' ? (
                    <ReactMarkdown>{result.coverLetter || ''}</ReactMarkdown>
                  ) : (
                    <div className="bg-black/30 p-4 rounded-lg border border-slate-700 font-mono text-sm whitespace-pre-wrap">
                      <div className="flex items-center gap-2 text-pink-400 mb-2 border-b border-slate-700 pb-2">
                        <PlayCircle size={16} /> Ready for HeyGen Avatar
                      </div>
                      {result.videoScript}
                    </div>
                  )}
                </div>
                
                {activeTab === 'cover' && result.resumeSummary && (
                   <div className="mt-6 p-4 bg-emerald-900/10 border border-emerald-500/20 rounded-lg">
                      <h5 className="text-xs font-bold text-emerald-500 uppercase mb-1">Resume Summary Update</h5>
                      <p className="text-sm text-emerald-100">{result.resumeSummary}</p>
                   </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const BotIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/>
    <rect width="20" height="14" x="2" y="8" rx="2" ry="2"/>
    <path d="M12 12v6"/>
    <path d="M8 18a4 4 0 1 0 8 0"/>
  </svg>
)

export default JobAutomator;