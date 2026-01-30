
import React, { useState, useMemo } from 'react';
import { Search, Heart, Award, TrendingUp, Users, User, Crown, Star } from 'lucide-react';
import { Participant } from '../types';
import { GLOBAL_SETTINGS } from '../constants';

interface ParticipantListProps {
  participants: Participant[];
  onVote: (id: string) => void;
  isLeaderboard?: boolean;
}

export const ParticipantList: React.FC<ParticipantListProps> = ({ participants, onVote, isLeaderboard = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const sortedParticipants = useMemo(() => {
    return [...participants].sort((a, b) => b.votes - a.votes);
  }, [participants]);

  const topThree = useMemo(() => sortedParticipants.slice(0, 3), [sortedParticipants]);

  const filteredParticipants = useMemo(() => {
    return sortedParticipants.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.instagram.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [sortedParticipants, searchTerm]);

  return (
    <div className="w-full space-y-6 md:space-y-12">
      {/* Enhancement 2: Top 3 Spotlight */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
        {topThree.map((p, i) => (
          <div 
            key={p.id} 
            className="bg-white border-2 rounded-[2rem] p-6 md:p-10 flex flex-col items-center text-center space-y-4 shadow-xl relative overflow-hidden group transition-all hover:-translate-y-2"
            style={{ borderColor: i === 0 ? GLOBAL_SETTINGS.goldColor : GLOBAL_SETTINGS.borderColor }}
          >
            {i === 0 && <Crown className="absolute top-4 right-4 w-8 h-8 text-gold-500 animate-bounce" style={{ color: GLOBAL_SETTINGS.goldColor }} />}
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center bg-gray-50 border-4 border-white shadow-inner relative">
               <span className="text-xl md:text-3xl font-black">{p.name.charAt(0)}</span>
               <div className="absolute -bottom-2 -right-2 bg-black text-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-xs md:text-base font-black">
                 {i + 1}
               </div>
            </div>
            <div className="space-y-1">
               <h4 className="text-sm md:text-xl font-black uppercase tracking-tight">{p.name}</h4>
               <p className="text-[10px] md:text-sm font-bold opacity-30 italic">@{p.instagram.replace('@','')}</p>
            </div>
            <div className="flex items-center gap-3 bg-gray-50 px-5 py-2 rounded-full border border-gray-100">
               <Star className="w-3 h-3 md:w-4 md:h-4 text-orange-400 fill-current" />
               <span className="text-xs md:text-lg font-black">{p.votes} Votes</span>
            </div>
            <button 
               onClick={() => onVote(p.id)}
               className="w-full py-3 md:py-4 rounded-xl bg-[#0A0A0A] text-white text-[10px] md:text-xs font-black uppercase tracking-widest active:scale-95 transition-transform"
            >
               Support Rank
            </button>
          </div>
        ))}
      </div>

      {/* Main List Table */}
      <div className="bg-white border rounded-[1.25rem] md:rounded-[2.5rem] overflow-hidden shadow-xl" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
        <div className="p-4 md:p-8 border-b flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-50/20" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
          <div className="flex items-center space-x-3 w-full md:w-auto">
            <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg flex items-center justify-center shadow-md text-white" style={{ backgroundColor: GLOBAL_SETTINGS.textColor }}>
               <Users className="w-4 h-4 md:w-6 md:h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-sm md:text-xl font-black tracking-tight" style={{ color: GLOBAL_SETTINGS.textColor }}>All Participants</h3>
              <p className="text-[7px] md:text-[9px] font-black uppercase tracking-[0.1em] opacity-40">{participants.length} Active in Pool</p>
            </div>
          </div>
          
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 md:left-5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-4 md:h-4 opacity-20" />
            <input 
              type="text" 
              placeholder="Find a handle..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border rounded-lg md:rounded-xl py-2 md:py-3.5 pl-9 md:pl-12 pr-4 text-[10px] md:text-sm outline-none transition-all shadow-sm"
              style={{ borderColor: GLOBAL_SETTINGS.borderColor, color: GLOBAL_SETTINGS.textColor }}
            />
          </div>
        </div>

        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-left min-w-[300px]">
            <thead className="text-[7px] md:text-[9px] uppercase font-black tracking-widest opacity-40 bg-gray-50/30" style={{ color: GLOBAL_SETTINGS.textColor }}>
              <tr>
                <th className="px-3 md:px-8 py-2 md:py-4 w-12 md:w-20">Rank</th>
                <th className="px-3 md:px-8 py-2 md:py-4">Identity</th>
                <th className="px-3 md:px-8 py-2 md:py-4 w-16 md:w-32">Votes</th>
                <th className="px-3 md:px-8 py-2 md:py-4 text-right">Support</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredParticipants.map((p, index) => (
                <tr key={p.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-3 md:px-8 py-3 md:py-6">
                    <div className={`w-6 h-6 md:w-9 md:h-9 rounded-md md:rounded-xl flex items-center justify-center font-black text-[9px] md:text-sm ${
                      index < 3 ? 'text-white shadow-md' : 'text-gray-400 bg-gray-50/50'
                    }`} style={{ backgroundColor: index === 0 ? GLOBAL_SETTINGS.goldColor : (index < 3 ? '#0A0A0A' : '') }}>
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-3 md:px-8 py-3 md:py-6">
                    <div className="flex items-center space-x-2 md:space-x-4">
                      <div className="w-7 h-7 md:w-11 md:h-11 bg-gray-50 border rounded-md md:rounded-xl flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
                        <User className="w-3.5 h-3.5 md:w-5 md:h-5 opacity-20 group-hover:opacity-100" />
                      </div>
                      <div>
                        <div className="font-black text-[10px] md:text-base flex items-center space-x-1.5" style={{ color: GLOBAL_SETTINGS.textColor }}>
                          <span className="truncate max-w-[50px] md:max-w-none">{p.name}</span>
                          {index < 10 && (
                            <TrendingUp className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-blue-500" />
                          )}
                        </div>
                        <div className="text-[8px] md:text-xs font-bold opacity-30">@{p.instagram.replace('@','')}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 md:px-8 py-3 md:py-6">
                    <span className="font-black text-xs md:text-2xl tabular-nums" style={{ color: GLOBAL_SETTINGS.textColor }}>{p.votes}</span>
                  </td>
                  <td className="px-3 md:px-8 py-3 md:py-6 text-right">
                    <button 
                      onClick={() => onVote(p.id)}
                      className="inline-flex items-center gap-1.5 bg-white border text-black px-2.5 md:px-6 py-1.5 md:py-3 rounded-md md:rounded-xl text-[8px] md:text-xs font-black transition-all active:scale-95 hover:bg-black hover:text-white group-hover:border-black"
                      style={{ borderColor: GLOBAL_SETTINGS.borderColor }}
                    >
                      <Heart className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 group-hover:text-red-500 transition-colors" />
                      <span className="hidden sm:inline">VOTE</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
