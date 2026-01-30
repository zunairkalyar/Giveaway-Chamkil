
import React from 'react';
import { Trophy, Calendar, Star, Sparkles } from 'lucide-react';
import { GLOBAL_SETTINGS, MOCK_PREVIOUS_WINNERS } from '../constants';

export const WinnerArchive: React.FC = () => {
  return (
    <div className="w-full bg-white border rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-xl" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
      <div className="p-6 md:p-10 border-b flex items-center gap-4 bg-gray-50/20" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
        <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl flex items-center justify-center bg-[#0A0A0A] text-white shadow-lg">
          <Trophy className="w-5 h-5 md:w-7 md:h-7" style={{ color: GLOBAL_SETTINGS.goldColor }} />
        </div>
        <div className="text-left">
          <h3 className="text-lg md:text-2xl font-black tracking-tight" style={{ color: GLOBAL_SETTINGS.textColor }}>Hall of Fame</h3>
          <p className="text-[9px] md:text-xs font-black uppercase tracking-widest opacity-40">Verified Previous Winners</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50 border-b" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
            <tr>
              <th className="px-6 md:px-10 py-4 text-[9px] font-black uppercase tracking-widest opacity-40">Period</th>
              <th className="px-6 md:px-10 py-4 text-[9px] font-black uppercase tracking-widest opacity-40">Winner</th>
              <th className="px-6 md:px-10 py-4 text-[9px] font-black uppercase tracking-widest opacity-40">Prize</th>
              <th className="px-6 md:px-10 py-4 text-[9px] font-black uppercase tracking-widest opacity-40 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_PREVIOUS_WINNERS.map((winner, idx) => (
              <tr key={idx} className="group hover:bg-gray-50/30 transition-colors">
                <td className="px-6 md:px-10 py-5 md:py-8">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 opacity-20" />
                    <span className="font-bold text-xs md:text-base opacity-40">{winner.week}</span>
                  </div>
                </td>
                <td className="px-6 md:px-10 py-5 md:py-8">
                  <div className="flex flex-col">
                    <span className="font-black text-xs md:text-lg" style={{ color: GLOBAL_SETTINGS.textColor }}>{winner.name}</span>
                    <span className="text-[10px] md:text-xs font-bold opacity-30 italic">{winner.instagram}</span>
                  </div>
                </td>
                <td className="px-6 md:px-10 py-5 md:py-8">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3 h-3 text-gold-500" style={{ color: GLOBAL_SETTINGS.goldColor }} />
                    <span className="font-bold text-[10px] md:text-sm uppercase tracking-tight">{winner.prize}</span>
                  </div>
                </td>
                <td className="px-6 md:px-10 py-5 md:py-8 text-right">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-600 text-[8px] md:text-[10px] font-black uppercase tracking-widest">
                    Claimed
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
