
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Participant } from '../types';
import { Trophy, Sparkles, X, Loader2, Heart, Droplet, Users, Zap } from 'lucide-react';
import { SKINCARE_PRODUCTS, GLOBAL_SETTINGS } from '../constants';

interface WinnerAnimationProps {
  status: 'idle' | 'pre-announcement' | 'animation' | 'selection' | 'reset';
  // Fixed typo from 'Participants' to 'Participant'
  participants: Participant[];
  onComplete: (winner: Participant) => void;
}

export const WinnerAnimation: React.FC<WinnerAnimationProps> = ({ status, participants, onComplete }) => {
  const [show, setShow] = useState(false);
  const [randomWinner, setRandomWinner] = useState<Participant | null>(null);
  const [fanFavoriteWinner, setFanFavoriteWinner] = useState<Participant | null>(null);
  const [reelNames, setReelNames] = useState<string[]>([]);
  const reelRef = useRef<HTMLDivElement>(null);
  
  const hasReachedGoal = participants.length >= GLOBAL_SETTINGS.minParticipantsForFanFavorite;

  const weeklyPrize = useMemo(() => {
    return SKINCARE_PRODUCTS[Math.floor(Math.random() * SKINCARE_PRODUCTS.length)];
  }, [randomWinner]);

  useEffect(() => {
    if (status !== 'idle' && status !== 'reset') {
      setShow(true);
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else if (status === 'reset') {
      const timeout = setTimeout(() => {
        setShow(false);
        setRandomWinner(null);
        setFanFavoriteWinner(null);
        document.body.style.overflow = 'unset';
        document.documentElement.style.overflow = 'unset';
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [status]);

  // Generate names for the reel
  useEffect(() => {
    if (status === 'animation' && participants.length > 0) {
      const names = Array.from({ length: 40 }, () => {
        const p = participants[Math.floor(Math.random() * participants.length)];
        return p.name;
      });
      setReelNames(names);
    }
  }, [status, participants]);

  useEffect(() => {
    if (status === 'selection' && !randomWinner && participants.length > 0) {
      // 1. Determine Random Winner
      const rWinner = participants[Math.floor(Math.random() * participants.length)];
      
      // 2. Determine Fan Favorite
      let fWinner = null;
      if (hasReachedGoal) {
        fWinner = [...participants].sort((a, b) => b.votes - a.votes)[0];
      }

      // Add actual winner to the end of the reel logic for a smooth stop
      setReelNames(prev => [...prev.slice(0, 38), "...", rWinner.name]);

      const timeout = setTimeout(() => {
        setRandomWinner(rWinner);
        if (fWinner) setFanFavoriteWinner(fWinner);
        onComplete(rWinner);
      }, GLOBAL_SETTINGS.winnerAnnouncementDelay || 5000);
      
      return () => clearTimeout(timeout);
    }
  }, [status, randomWinner, participants, onComplete, hasReachedGoal]);

  const handleClose = () => {
    if (status === 'selection' || status === 'reset' || status === 'idle') {
      setShow(false);
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    }
  };

  if (!show) return null;

  return (
    <div 
      className="fixed inset-0 z-[10000] bg-white w-screen h-screen h-[100dvh] flex flex-col items-center justify-center overflow-hidden animate-in fade-in duration-500 touch-none"
      onClick={(e) => e.stopPropagation()} 
    >
      <button 
        onClick={handleClose}
        className="absolute top-4 right-4 md:top-8 md:right-8 z-[10001] p-3 md:p-4 bg-gray-50 rounded-full hover:bg-gray-100 transition-all active:scale-90 shadow-sm border border-gray-100"
        aria-label="Close"
      >
        <X className="w-6 h-6 md:w-8 md:h-8" style={{ color: GLOBAL_SETTINGS.textColor }} />
      </button>

      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-8 md:space-y-12 bg-white">
        
        {/* PHASE 1: PRE-ANNOUNCEMENT - The Calm Before the Storm */}
        {status === 'pre-announcement' && (
          <div className="space-y-8 animate-in zoom-in duration-700">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl flex items-center justify-center mx-auto shadow-2xl animate-pulse" style={{ backgroundColor: GLOBAL_SETTINGS.goldColor }}>
              <Zap className="w-12 h-12 md:w-16 md:h-16 text-white" />
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight" style={{ color: GLOBAL_SETTINGS.textColor }}>Selection Week</h1>
              <p className="text-sm md:text-xl font-medium opacity-60 px-4">
                Synchronizing <span className="font-bold text-black">{participants.length}</span> entries for the grand draw.
              </p>
            </div>
            <div className="w-48 md:w-64 h-2 bg-gray-100 mx-auto rounded-full overflow-hidden">
               <div className="h-full w-full animate-progress-fast" style={{ backgroundColor: GLOBAL_SETTINGS.textColor }}></div>
            </div>
          </div>
        )}

        {/* PHASE 2: REEL ANIMATION - High Energy Shuffling */}
        {(status === 'animation' || (status === 'selection' && !randomWinner)) && (
          <div className="w-full space-y-12 max-w-4xl">
            <div className="flex flex-col items-center">
               <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] mb-12 opacity-30 animate-pulse">Scanning Bio-Digital Identity...</p>
               
               {/* The Reel Wrapper */}
               <div className="relative h-20 md:h-40 w-full overflow-hidden border-y-2 border-gray-100 bg-gray-50/30">
                  <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-white to-transparent z-10"></div>
                  <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-white to-transparent z-10"></div>
                  
                  <div className="flex flex-col items-center animate-reel-fast">
                    {reelNames.map((name, i) => (
                      <div key={i} className="h-20 md:h-40 flex items-center justify-center text-2xl md:text-6xl font-black uppercase tracking-tighter italic opacity-40 shrink-0" style={{ color: GLOBAL_SETTINGS.textColor }}>
                        {name}
                      </div>
                    ))}
                  </div>
               </div>
            </div>
            <div className="relative mt-8">
               <Loader2 className="w-12 h-12 md:w-16 md:h-16 animate-spin mx-auto opacity-10" />
               <Droplet className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 animate-bounce" style={{ color: GLOBAL_SETTINGS.goldColor }} />
            </div>
          </div>
        )}

        {/* PHASE 3: WINNER REVEALED - Dramatic Reveal */}
        {(status === 'selection' || status === 'reset') && randomWinner && (
          <div className="w-full h-full flex flex-col items-center justify-center space-y-6 md:space-y-10 animate-in slide-in-from-bottom-12 duration-1000 overflow-y-auto no-scrollbar py-12 px-4">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-white px-6 py-2.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest shadow-2xl animate-bounce" style={{ backgroundColor: GLOBAL_SETTINGS.goldColor }}>
                <Trophy className="w-4 h-4" />
                Sparkle Draw Winner
              </div>
              
              <div className="relative mt-4">
                <div className="w-32 h-32 md:w-56 md:h-56 rounded-[2.5rem] md:rounded-[4rem] flex items-center justify-center shadow-2xl mx-auto border-[12px] border-white ring-1 ring-gray-100 animate-in zoom-in duration-700" style={{ backgroundColor: GLOBAL_SETTINGS.textColor }}>
                   <Zap className="w-16 h-16 md:w-24 md:h-24" style={{ color: GLOBAL_SETTINGS.goldColor }} />
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 md:w-20 md:h-20 bg-white rounded-full shadow-2xl flex items-center justify-center border border-gray-50 animate-in fade-in slide-in-from-top-4 delay-300">
                  <Sparkles className="w-6 h-6 md:w-10 md:h-10" style={{ color: GLOBAL_SETTINGS.goldColor }} />
                </div>
              </div>

              <div className="space-y-1">
                <h2 className="text-4xl md:text-8xl font-black tracking-tightest leading-none uppercase" style={{ color: GLOBAL_SETTINGS.textColor }}>{randomWinner.name}</h2>
                <p className="text-sm md:text-2xl font-bold opacity-30 italic">@{randomWinner.instagram.replace('@','')}</p>
              </div>
            </div>

            {/* Conditional Fan Favorite Reveal */}
            <div className="w-full max-w-sm bg-gray-50 rounded-[2rem] p-6 md:p-10 border-2 border-dashed border-gray-200 animate-in fade-in slide-in-from-bottom-4 delay-500">
              {hasReachedGoal && fanFavoriteWinner ? (
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 text-black/60 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border border-gray-200">
                    <Heart className="w-3 h-3 text-red-500" />
                    Fan Favorite Winner
                  </div>
                  <h3 className="text-xl md:text-3xl font-black" style={{ color: GLOBAL_SETTINGS.textColor }}>{fanFavoriteWinner.name}</h3>
                  <p className="text-xs md:text-sm font-bold opacity-40">@{fanFavoriteWinner.instagram.replace('@','')}</p>
                </div>
              ) : (
                <div className="space-y-3 opacity-40">
                  <div className="flex justify-center mb-1"><Users className="w-8 h-8" /></div>
                  <p className="text-[10px] font-black uppercase tracking-widest">Fan Favorite Reward</p>
                  <p className="text-[9px] md:text-[11px] leading-tight px-4 font-bold">Goal of {GLOBAL_SETTINGS.minParticipantsForFanFavorite.toLocaleString()} not met. Draw Locked.</p>
                </div>
              )}
            </div>

            {/* Prize Announcement */}
            <div className="bg-white border rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-10 w-full max-w-sm shadow-xl animate-in zoom-in delay-700" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
               <p className="text-[8px] md:text-[11px] font-black uppercase tracking-[0.3em] mb-2 opacity-40">Your Prize</p>
               <p className="text-sm md:text-2xl font-black uppercase italic leading-tight" style={{ color: GLOBAL_SETTINGS.textColor }}>{weeklyPrize}</p>
            </div>

            <button 
              onClick={handleClose}
              className="text-white px-12 md:px-24 py-5 md:py-10 rounded-xl md:rounded-[3rem] font-black text-sm md:text-3xl shadow-2xl active:scale-95 transition-all flex items-center gap-4 border-2 animate-in slide-in-from-bottom-8 delay-1000"
              style={{ backgroundColor: GLOBAL_SETTINGS.textColor, borderColor: GLOBAL_SETTINGS.goldColor }}
            >
              CLAIM REWARDS
              <Sparkles className="w-5 h-5 md:w-10 md:h-10" style={{ color: GLOBAL_SETTINGS.goldColor }} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes reel {
          0% { transform: translateY(0); }
          100% { transform: translateY(-80%); } /* Cycles through roughly 80% of generated names */
        }
        .animate-reel-fast {
          animation: reel 4s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        }
        @keyframes progress-fast {
          0% { width: 0; }
          100% { width: 100%; }
        }
        .animate-progress-fast {
          animation: progress-fast 3s linear forwards;
        }
      `}</style>
    </div>
  );
};
