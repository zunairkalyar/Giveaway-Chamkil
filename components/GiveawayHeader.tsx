
import React, { useState, useEffect } from 'react';
import { Trophy, Clock, ExternalLink, Zap } from 'lucide-react';
import { Participant } from '../types';
import { formatTimeRemaining } from '../services/timeService';
import { GLOBAL_SETTINGS } from '../constants';

interface GiveawayHeaderProps {
  nextTime: string;
  lastWinner: Participant | null;
}

export const GiveawayHeader: React.FC<GiveawayHeaderProps> = ({ nextTime, lastWinner }) => {
  const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = new Date(nextTime).getTime() - new Date().getTime();
      if (diff <= 0) {
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        return;
      }
      setTimeLeft(formatTimeRemaining(diff));
    }, 1000);
    return () => clearInterval(timer);
  }, [nextTime]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 w-full max-w-[1200px] mx-auto px-2">
      {/* COMPACT LUXURY TIMER CARD */}
      <div className="bg-[#0A0A0A] text-white rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-8 flex flex-col justify-between overflow-hidden relative shadow-2xl border border-white/5 group transition-all duration-700 hover:scale-[1.01] min-h-[200px] md:min-h-[240px]">
        {/* Background Glow Only */}
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-gold-500/5 blur-[80px] rounded-full"></div>

        <div className="relative z-10 text-left space-y-6 md:space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 backdrop-blur-md">
                <Clock className="w-4 h-4 md:w-5 md:h-5 animate-spin-slow" style={{ color: GLOBAL_SETTINGS.goldColor }} />
              </div>
              <div className="space-y-0.5">
                <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] text-white/40 block leading-none">Next Draw</span>
                <span className="text-[10px] md:text-sm font-black uppercase tracking-widest text-white leading-none">Sunday Live</span>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-end gap-1 md:gap-4 px-1">
            <TimeUnit value={timeLeft.days} label="Days" />
            <span className="text-xl md:text-4xl font-black mb-2 md:mb-5 text-white/10">:</span>
            <TimeUnit value={timeLeft.hours} label="Hours" />
            <span className="text-xl md:text-4xl font-black mb-2 md:mb-5 text-white/10">:</span>
            <TimeUnit value={timeLeft.minutes} label="Mins" />
            <span className="text-xl md:text-4xl font-black mb-2 md:mb-5 text-white/10">:</span>
            <TimeUnit value={timeLeft.seconds} label="Secs" />
          </div>
        </div>

        <div className="mt-4 md:mt-6 relative z-10 flex items-center justify-between border-t border-white/5 pt-4">
          <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: GLOBAL_SETTINGS.goldColor }}></div>
             <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Secure Sync</span>
          </div>
        </div>
      </div>

      {/* COMPACT WINNER CARD - Simplified */}
      <div className="bg-white border rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-8 flex flex-col justify-between shadow-sm group text-left min-h-[200px] md:min-h-[240px]" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
        <div className="space-y-6 md:space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center bg-gray-50 border border-gray-100">
                <Trophy className="w-4 h-4 md:w-5 md:h-5" style={{ color: GLOBAL_SETTINGS.goldColor }} />
              </div>
              <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] opacity-30">Previous Champion</span>
            </div>
            {lastWinner && (
              <a href={`https://instagram.com/${lastWinner.instagram}`} target="_blank" rel="noopener noreferrer" className="bg-gray-50 p-2 rounded-lg text-gray-400 hover:text-black transition-all border border-gray-100">
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
          
          <div className="flex flex-col space-y-1">
            <h2 className="text-2xl md:text-4xl font-black tracking-tightest leading-none uppercase truncate" style={{ color: GLOBAL_SETTINGS.textColor }}>
              {lastWinner?.name || "No Champion"}
            </h2>
            <p className="text-[10px] md:text-lg font-bold opacity-20 italic">
              @{lastWinner?.instagram.replace('@', '') || "chamkili"}
            </p>
          </div>
        </div>
        
        <div className="mt-4 md:mt-6 flex items-center justify-between border-t pt-4" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
           <div className="text-[8px] md:text-xs font-black uppercase tracking-widest opacity-40">
              {lastWinner?.votes || 0} Votes Recorded
           </div>
           <div className="text-[8px] md:text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-widest bg-black text-white shadow-xl">
              Verified
           </div>
        </div>
      </div>
    </div>
  );
};

const TimeUnit = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center md:text-left flex-1">
    <div className="text-2xl md:text-5xl font-black tracking-tightest tabular-nums leading-none text-white">
      {value}
    </div>
    <div className="text-[7px] md:text-[8px] uppercase font-black text-white/20 mt-1 tracking-[0.2em]">{label}</div>
  </div>
);
