
import React, { useState } from 'react';
import { User, Instagram, CheckCircle2, ShieldCheck, AlertCircle, Droplet } from 'lucide-react';
import { Participant } from '../types';
import { GLOBAL_SETTINGS } from '../constants';

interface EntryFormProps {
  onEnter: (entry: { name: string; instagram: string }) => void;
  existingParticipants: Participant[];
}

export const EntryForm: React.FC<EntryFormProps> = ({ onEnter, existingParticipants }) => {
  const [name, setName] = useState('');
  const [instagram, setInstagram] = useState('');
  const [followed, setFollowed] = useState(false);
  const [tagged, setTagged] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !instagram.trim()) {
      setError('Name and Instagram are required.');
      return;
    }

    const cleanHandle = instagram.startsWith('@') ? instagram.toLowerCase() : `@${instagram.toLowerCase()}`;
    const isDuplicate = existingParticipants.some(p => p.instagram.toLowerCase() === cleanHandle);
    
    if (isDuplicate) {
      setError('This handle is already registered.');
      return;
    }

    if (!followed || !tagged) {
      setError('Requirements must be completed.');
      return;
    }

    setError('');
    onEnter({ name, instagram: cleanHandle });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full bg-white border rounded-[1.5rem] md:rounded-[3rem] p-4 md:p-12 shadow-2xl shadow-gray-200/20 space-y-4 md:space-y-8 animate-in zoom-in duration-500" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-8">
        <div className="space-y-1.5 md:space-y-4">
          <label className="block text-[8px] md:text-[10px] font-black uppercase ml-1 tracking-widest opacity-40" style={{ color: GLOBAL_SETTINGS.textColor }}>Your Identity</label>
          <div className="relative group">
            <User className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-5 md:h-5 opacity-20" />
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full bg-gray-50 border rounded-xl md:rounded-2xl py-3 md:py-6 pl-10 md:pl-16 pr-4 md:pr-6 outline-none transition-all font-semibold text-[11px] md:text-base"
              style={{ color: GLOBAL_SETTINGS.textColor, borderColor: 'transparent' }}
            />
          </div>
        </div>

        <div className="space-y-1.5 md:space-y-4">
          <label className="block text-[8px] md:text-[10px] font-black uppercase ml-1 tracking-widest opacity-40" style={{ color: GLOBAL_SETTINGS.textColor }}>Instagram Handle</label>
          <div className="relative group">
            <Instagram className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-5 md:h-5 opacity-20" />
            <input 
              type="text" 
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              placeholder="@handle"
              className="w-full bg-gray-50 border rounded-xl md:rounded-2xl py-3 md:py-6 pl-10 md:pl-16 pr-4 md:pr-6 outline-none transition-all font-semibold text-[11px] md:text-base"
              style={{ color: GLOBAL_SETTINGS.textColor, borderColor: 'transparent' }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
        <RequirementToggle 
          label="Follow @chamkili" 
          checked={followed} 
          onChange={setFollowed} 
        />
        <RequirementToggle 
          label="Tagged 2 Friends" 
          checked={tagged} 
          onChange={setTagged} 
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 text-red-600 p-3 md:p-5 rounded-xl border border-red-100">
          <AlertCircle className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
          <p className="text-[9px] md:text-xs font-black uppercase tracking-tight">{error}</p>
        </div>
      )}

      <div className="pt-2">
        <button 
          type="submit"
          className="w-full py-4 md:py-8 rounded-xl md:rounded-[2rem] font-black text-[11px] md:text-xl shadow-xl transition-all duration-300 flex items-center justify-center gap-2 md:gap-4 active:scale-95 border-b-4 border-black/20"
          style={{ 
            backgroundColor: GLOBAL_SETTINGS.textColor, 
            color: '#FFF7EE',
          }}
        >
          SECURE ENTRY
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 pt-1 opacity-20">
        <ShieldCheck className="w-3 h-3 md:w-4 md:h-4" />
        <p className="text-[7px] md:text-[9px] font-black uppercase tracking-widest">Sub-Space Verification</p>
      </div>
    </form>
  );
};

const RequirementToggle = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) => (
  <div 
    onClick={() => onChange(!checked)}
    className={`flex items-center justify-between p-3 md:p-6 rounded-xl md:rounded-[2rem] border transition-all cursor-pointer ${
      checked ? 'bg-white shadow-sm' : 'bg-gray-50'
    }`}
    style={{ borderColor: checked ? GLOBAL_SETTINGS.goldColor : 'transparent' }}
  >
    <span className="text-[9px] md:text-xs font-black uppercase tracking-tight" style={{ color: checked ? GLOBAL_SETTINGS.textColor : GLOBAL_SETTINGS.secondaryText }}>{label}</span>
    <div className={`w-5 h-5 md:w-8 md:h-8 rounded-full flex items-center justify-center border transition-all ${
      checked ? '' : 'bg-transparent border-gray-200'
    }`} style={{ backgroundColor: checked ? GLOBAL_SETTINGS.goldColor : 'transparent', borderColor: checked ? GLOBAL_SETTINGS.goldColor : '#E7DED9' }}>
      {checked && <CheckCircle2 className="w-3.5 h-3.5 md:w-5 md:h-5 text-white" />}
    </div>
  </div>
);
