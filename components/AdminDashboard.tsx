
import React, { useState } from 'react';
import { Participant } from '../types';
import { ShieldCheck, RefreshCcw, UserMinus, UserPlus, AlertTriangle, Code, Copy, CheckCircle } from 'lucide-react';

interface AdminDashboardProps {
  participants: Participant[];
  setParticipants: React.Dispatch<React.SetStateAction<Participant[]>>;
  setLastWinner: React.Dispatch<React.SetStateAction<Participant | null>>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ participants, setParticipants, setLastWinner }) => {
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [activeTab, setActiveTab] = useState<'manage' | 'deploy'>('manage');
  const [copied, setCopied] = useState(false);

  const embedCode = `<!-- ChamKili Giveaway Engine Embed -->
<div id="chamkili-wrapper" style="width: 100%; min-height: 800px; position: relative; overflow: hidden;">
  <iframe 
    id="chamkili-giveaway-iframe"
    src="${window.location.origin}" 
    style="width: 1px; min-width: 100%; height: 1000px; border: none; transition: height 0.3s ease;"
    scrolling="no"
    allow="clipboard-read; clipboard-write; camera"
  ></iframe>
</div>

<script>
  window.addEventListener('message', function(e) {
    const frame = document.getElementById('chamkili-giveaway-iframe');
    if (e.data && e.data.type === 'CHAMKILI_RESIZE' && frame) {
      frame.style.height = e.data.height + 'px';
    }
  }, false);
</script>`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetSystem = () => {
    setParticipants([]);
    setLastWinner(null);
    localStorage.removeItem('subspace_participants');
    localStorage.removeItem('subspace_last_winner');
    setShowConfirmReset(false);
    alert('System has been fully reset.');
  };

  const removeParticipant = (id: string) => {
    setParticipants(prev => prev.filter(p => p.id !== id));
  };

  const pickManualWinner = (p: Participant) => {
    setLastWinner(p);
    alert(`Winner manually set to ${p.name}`);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto p-4 md:p-12 bg-white border rounded-[3rem] shadow-2xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
            <ShieldCheck className="w-8 h-8" />
            Control Center
          </h1>
          <p className="text-gray-500 text-sm">System management and Shopify deployment.</p>
        </div>
        
        <div className="flex bg-gray-50 p-1 rounded-2xl border">
          <button 
            onClick={() => setActiveTab('manage')}
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'manage' ? 'bg-white shadow-md' : 'opacity-40'}`}
          >
            Management
          </button>
          <button 
            onClick={() => setActiveTab('deploy')}
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'deploy' ? 'bg-white shadow-md' : 'opacity-40'}`}
          >
            Shopify Embed
          </button>
        </div>
      </div>

      {activeTab === 'manage' ? (
        <div className="space-y-8">
          {showConfirmReset && (
            <div className="bg-red-600 text-white p-8 rounded-3xl flex items-center justify-between shadow-2xl animate-in slide-in-from-top-4 duration-300">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6" />
                  Are you absolutely sure?
                </h3>
                <p className="opacity-80">This will delete all participants and wipe the winner history.</p>
              </div>
              <div className="flex gap-4">
                <button onClick={() => setShowConfirmReset(false)} className="bg-white/20 px-4 py-2 rounded-xl font-bold hover:bg-white/30 transition">Cancel</button>
                <button onClick={resetSystem} className="bg-white text-red-600 px-4 py-2 rounded-xl font-bold shadow-lg hover:bg-gray-100 transition">Confirm Reset</button>
              </div>
            </div>
          )}

          <div className="bg-gray-50 border rounded-3xl shadow-sm overflow-hidden">
            <div className="p-6 border-b flex items-center justify-between bg-white">
               <h3 className="font-bold text-lg">Active Participants ({participants.length})</h3>
               <button 
                onClick={() => setShowConfirmReset(true)}
                className="text-red-600 text-xs font-black uppercase tracking-widest"
              >
                Reset All
              </button>
            </div>
            <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
              {participants.map(p => (
                <div key={p.id} className="p-4 flex items-center justify-between hover:bg-white transition">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-white border rounded-full flex items-center justify-center font-bold">{p.name.charAt(0)}</div>
                    <div>
                      <div className="font-bold">{p.name}</div>
                      <div className="text-xs text-gray-400">{p.instagram} • {p.votes} votes</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => pickManualWinner(p)}
                      className="bg-black text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gold-600 transition"
                    >
                      WINNER
                    </button>
                    <button 
                      onClick={() => removeParticipant(p.id)}
                      className="bg-red-50 text-red-600 p-2 rounded-xl hover:bg-red-600 hover:text-white transition"
                    >
                      <UserMinus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in duration-500">
           <div className="bg-gray-900 rounded-3xl p-8 space-y-6 overflow-hidden relative group">
              <div className="flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <Code className="w-6 h-6 text-gold-500" />
                    <h3 className="text-white font-black uppercase tracking-widest text-sm">Shopify Custom Liquid Code</h3>
                 </div>
                 <button 
                  onClick={copyEmbed}
                  className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-xs font-black uppercase flex items-center gap-2 transition-all"
                 >
                    {copied ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy Snippet'}
                 </button>
              </div>
              <pre className="text-gold-100/50 text-[10px] font-mono whitespace-pre-wrap leading-relaxed select-all">
                {embedCode}
              </pre>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border rounded-2xl space-y-3">
                 <h4 className="font-black uppercase text-xs tracking-widest">1. Deploy to Vercel</h4>
                 <p className="text-xs text-gray-500 leading-relaxed">Push your code to GitHub and connect it to Vercel. Ensure your Environment Variables are set if needed.</p>
              </div>
              <div className="p-6 border rounded-2xl space-y-3">
                 <h4 className="font-black uppercase text-xs tracking-widest">2. Paste in Shopify</h4>
                 <p className="text-xs text-gray-500 leading-relaxed">Add a "Custom Liquid" block to any page in your Shopify Theme Editor and paste the code above.</p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
