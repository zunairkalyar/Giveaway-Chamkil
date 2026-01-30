
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Zap, Archive, TrendingUp, Play, Share2, Info, Sparkles, Droplet, Copy, CheckCircle, ArrowRight, UserPlus, Flame, Code, Terminal } from 'lucide-react';
import { GiveawayHeader } from './components/GiveawayHeader';
import { EntryForm } from './components/EntryForm';
import { ParticipantList } from './components/ParticipantList';
import { WinnerAnimation } from './components/WinnerAnimation';
import { CommunityGoal } from './components/CommunityGoal';
import { AdminDashboard } from './components/AdminDashboard';
import { WinnerArchive } from './components/WinnerArchive';
import { MOCK_PARTICIPANTS, MOCK_LAST_WINNER, SKINCARE_PRODUCTS, GLOBAL_SETTINGS, APP_CONFIG } from './constants';
import { Participant, GiveawayState } from './types';
import { getPKTTime, getNextSundayNoon } from './services/timeService';

const App: React.FC = () => {
  const [participants, setParticipants] = useState<Participant[]>(() => {
    const saved = localStorage.getItem('subspace_participants');
    return saved ? JSON.parse(saved) : MOCK_PARTICIPANTS;
  });
  
  const [lastWinner, setLastWinner] = useState<Participant | null>(() => {
    const saved = localStorage.getItem('subspace_last_winner');
    return saved ? JSON.parse(saved) : MOCK_LAST_WINNER;
  });

  const [recentActivities, setRecentActivities] = useState<string[]>([]);
  const [prizeValue, setPrizeValue] = useState(11.25);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  
  const [state, setState] = useState<GiveawayState>({
    participants: [],
    lastWinner: null,
    nextGiveawayTime: getNextSundayNoon().toISOString(),
    isLive: true,
    isAnimationRunning: false,
    powerHourMultiplier: 1,
    systemStatus: 'idle'
  });

  const [hasEntered, setHasEntered] = useState(false);
  const [userEntry, setUserEntry] = useState<Participant | null>(null);

  // Enhancement: Shopify iFrame Height Sync
  useEffect(() => {
    if (!mainRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const height = Math.ceil(entry.contentRect.height + 150); // Buffer for floating menu
        window.parent.postMessage({ type: 'CHAMKILI_RESIZE', height }, '*');
      }
    });
    observer.observe(mainRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const activities = [
      "New entry from @zara_glow",
      "Someone just voted for @bilal_m",
      "New share from @ayesha_o",
      "Fan Favorite pool is 85% full!",
      "New entry from @saad_skin"
    ];
    const interval = setInterval(() => {
      setRecentActivities(prev => [activities[Math.floor(Math.random() * activities.length)], ...prev].slice(0, 5));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem('subspace_participants', JSON.stringify(participants));
    localStorage.setItem('subspace_last_winner', JSON.stringify(lastWinner));
  }, [participants, lastWinner]);

  useEffect(() => {
    const interval = setInterval(() => {
      const pkt = getPKTTime();
      const currentDay = pkt.getDay();
      const hours = pkt.getHours();
      const minutes = pkt.getMinutes();

      if (currentDay === 0) {
        if (hours === 11 && minutes >= 55 && minutes < 56) {
          setState(prev => ({ ...prev, systemStatus: 'pre-announcement' }));
        } else if (hours === 11 && minutes >= 56 && minutes < 60) {
          setState(prev => ({ ...prev, systemStatus: 'animation', isAnimationRunning: true }));
        } else if (hours === 12 && minutes >= 0 && minutes < 5) {
          setState(prev => ({ ...prev, systemStatus: 'selection' }));
        } else if (hours === 12 && minutes >= 5 && minutes < 6) {
          setState(prev => ({ ...prev, systemStatus: 'reset' }));
        } else if (state.systemStatus !== 'idle' && !localStorage.getItem('is_testing_animation')) {
           setState(prev => ({ ...prev, systemStatus: 'idle', isAnimationRunning: false }));
        }
      } else if (state.systemStatus !== 'idle' && !localStorage.getItem('is_testing_animation')) {
        setState(prev => ({ ...prev, systemStatus: 'idle' }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [state.systemStatus]);

  const handleEntry = (newEntry: { name: string; instagram: string }) => {
    const participant: Participant = {
      id: Math.random().toString(36).substr(2, 9),
      name: newEntry.name,
      instagram: newEntry.instagram,
      votes: 1,
      referrals: 0,
      streak: 1,
      entryDate: new Date().toISOString(),
    };
    setParticipants(prev => [participant, ...prev]);
    setUserEntry(participant);
    setHasEntered(true);
    window.dispatchEvent(new CustomEvent('confetti-trigger'));
  };

  const handleVote = (id: string) => {
    setParticipants(prev => 
      prev.map(p => p.id === id ? { ...p, votes: p.votes + 1 } : p)
    );
  };

  const testGiveawaySequence = () => {
    localStorage.setItem('is_testing_animation', 'true');
    setPrizeValue(12.50);
    setState(prev => ({ ...prev, systemStatus: 'pre-announcement' }));
    setTimeout(() => { setState(prev => ({ ...prev, systemStatus: 'animation', isAnimationRunning: true })); }, 3000);
    setTimeout(() => { setState(prev => ({ ...prev, systemStatus: 'selection' })); }, 8000);
    setTimeout(() => {
      localStorage.removeItem('is_testing_animation');
      const pkt = getPKTTime();
      if (pkt.getDay() !== 0 || pkt.getHours() !== 12) {
         setState(prev => ({ ...prev, systemStatus: 'idle' }));
      }
    }, 15000);
  };

  const nearWinnerData = useMemo(() => {
    if (!userEntry) return null;
    const sorted = [...participants].sort((a, b) => b.votes - a.votes);
    const userRank = sorted.findIndex(p => p.id === userEntry.id) + 1;
    if (userRank > 1) {
      const nextPerson = sorted[userRank - 2];
      const diff = nextPerson.votes - userEntry.votes;
      return { rank: userRank, diff, overtakeHandle: nextPerson.instagram };
    }
    return { rank: 1, diff: 0, overtakeHandle: '' };
  }, [participants, userEntry]);

  const shareUrl = window.location.href;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div ref={mainRef} className="min-h-screen pb-40 md:pb-32 overflow-x-hidden" style={{ backgroundColor: GLOBAL_SETTINGS.bgColor, color: GLOBAL_SETTINGS.textColor }}>
      
      {/* Activity Ticker */}
      <div className="bg-black/5 border-b py-2 overflow-hidden whitespace-nowrap" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
        <div className="animate-marquee inline-flex gap-12 items-center">
          {recentActivities.map((act, i) => (
            <span key={i} className="text-[9px] font-black uppercase tracking-widest opacity-30 flex items-center gap-2">
              <Flame className="w-3 h-3 text-red-500" /> {act}
            </span>
          ))}
        </div>
      </div>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-20 pt-8 md:pt-12">
        
        {/* Admin Link (Hidden/Dev only) */}
        <div className="absolute top-2 right-2 opacity-10 hover:opacity-100 transition-opacity">
           <button onClick={() => setIsAdminOpen(!isAdminOpen)} className="p-2 bg-black text-white rounded-lg">
              <Terminal className="w-4 h-4" />
           </button>
        </div>

        {isAdminOpen ? (
          <div className="animate-in fade-in slide-in-from-top-4 duration-500">
             <AdminDashboard 
                participants={participants} 
                setParticipants={setParticipants} 
                setLastWinner={setLastWinner} 
             />
             <button onClick={() => setIsAdminOpen(false)} className="mt-8 text-xs font-black uppercase tracking-widest opacity-40">Back to Page View</button>
          </div>
        ) : (
          <>
            <section className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-top-4 duration-1000 text-center relative">
              <div className="flex flex-col items-center">
                <div className="max-w-4xl mx-auto space-y-2 md:space-y-4">
                  <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tightest uppercase leading-[0.9] italic" style={{ color: GLOBAL_SETTINGS.textColor }}>
                    ChamKili <span style={{ color: GLOBAL_SETTINGS.goldColor }}>Sparkle</span> Draw
                  </h1>
                  <p style={{ color: GLOBAL_SETTINGS.secondaryText }} className="font-bold uppercase tracking-[0.2em] md:tracking-[0.4em] text-[7px] sm:text-xs md:text-sm opacity-30">
                    Weekly Premium Skincare Rewards
                  </p>
                </div>
              </div>
              
              <GiveawayHeader 
                nextTime={state.nextGiveawayTime} 
                lastWinner={lastWinner}
              />
              
              <CommunityGoal 
                currentParticipants={participants.length} 
                target={1000} 
                prizeValue={prizeValue}
              />
            </section>

            <section id="giveaway" className="w-full space-y-8 md:space-y-16 scroll-mt-24">
              {!hasEntered ? (
                <div className="w-full space-y-6 md:space-y-12">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl md:text-6xl font-black tracking-tight" style={{ color: GLOBAL_SETTINGS.textColor }}>Entry Portal</h2>
                    <p style={{ color: GLOBAL_SETTINGS.secondaryText }} className="text-[11px] md:text-xl font-medium max-w-2xl mx-auto opacity-40">
                      Join the draw for a chance to win premium skincare.
                    </p>
                  </div>
                  <EntryForm 
                    onEnter={handleEntry} 
                    existingParticipants={participants} 
                  />
                </div>
              ) : (
                <div className="border rounded-[2rem] md:rounded-[4rem] p-8 md:p-24 text-center shadow-2xl relative overflow-hidden bg-white mx-auto" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
                  {nearWinnerData && nearWinnerData.rank > 1 && (
                    <div className="absolute top-0 left-0 right-0 bg-black text-white py-3 md:py-6 px-4 flex items-center justify-center gap-3 animate-pulse z-20">
                      <Flame className="w-5 h-5 text-orange-500" />
                      <span className="text-[11px] md:text-2xl font-black uppercase tracking-tightest">
                        Rank #{nearWinnerData.rank}: You're just {nearWinnerData.diff + 1} votes from overtaking {nearWinnerData.overtakeHandle}!
                      </span>
                    </div>
                  )}

                  <div className="relative z-10 max-w-3xl mx-auto space-y-8 md:space-y-12">
                    <div className="w-20 h-20 md:w-40 md:h-40 rounded-full flex items-center justify-center mx-auto shadow-2xl bg-[#0A0A0A] text-white">
                      <CheckCircle className="w-10 h-10 md:w-20 md:h-20" style={{ color: GLOBAL_SETTINGS.goldColor }} />
                    </div>
                    
                    <div className="space-y-3 md:space-y-6">
                      <h3 className="text-3xl md:text-7xl font-black italic tracking-tightest" style={{ color: GLOBAL_SETTINGS.textColor }}>You're in! 🌟</h3>
                      <p className="text-xs md:text-xl font-medium opacity-40 leading-relaxed">Your entry is live. Refer friends for votes and unlock your exclusive reward below.</p>
                    </div>
                    
                    <div className="bg-gray-50 border-4 border-dashed border-gray-200 p-8 md:p-14 rounded-[2.5rem] md:rounded-[3.5rem] space-y-6 md:space-y-8 group transition-all hover:border-gold-500 hover:bg-white">
                      <div>
                        <p className="text-[9px] md:text-xs font-black uppercase tracking-[0.4em] opacity-30 mb-3">Member Voucher</p>
                        <div 
                          onClick={() => copyToClipboard(APP_CONFIG.COUPON_CODE)}
                          className="text-4xl md:text-8xl font-black cursor-pointer select-none tracking-tightest group-hover:scale-105 transition-transform duration-700" 
                          style={{ color: GLOBAL_SETTINGS.textColor }}
                        >
                          {APP_CONFIG.COUPON_CODE}
                        </div>
                        <p className="text-xs md:text-xl font-black mt-3 uppercase tracking-widest" style={{ color: GLOBAL_SETTINGS.goldColor }}>15% OFF ALL PRODUCTS</p>
                      </div>
                      <button onClick={() => copyToClipboard(APP_CONFIG.COUPON_CODE)} className="flex items-center gap-2.5 mx-auto text-[9px] md:text-sm font-black uppercase tracking-[0.2em] opacity-30 group-hover:opacity-100 transition-opacity">
                        <Copy className="w-4 h-4" /> Tap to Copy Code
                      </button>
                    </div>

                    <div className="space-y-6 md:space-y-8">
                      <div className="bg-white border-2 p-4 md:p-8 rounded-2xl md:rounded-[2rem] flex items-center justify-between shadow-sm overflow-hidden" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
                        <code className="text-xs md:text-lg font-bold truncate pr-6 opacity-30">{shareUrl}</code>
                        <button onClick={() => copyToClipboard(shareUrl)} className="bg-black text-white px-5 md:px-10 py-3 md:py-5 rounded-xl md:rounded-2xl text-[9px] md:text-xs font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all">Copy</button>
                      </div>
                      
                      <button 
                        onClick={() => navigator.share?.({ title: 'Glow Giveaway', url: shareUrl })}
                        className="w-full flex items-center justify-center gap-4 bg-green-500 hover:bg-green-600 text-white py-5 md:py-8 rounded-[1.5rem] md:rounded-[2.5rem] font-black text-sm md:text-2xl transition-all shadow-2xl active:scale-95 border-b-[6px] border-green-700"
                      >
                        <Share2 className="w-5 h-5 md:w-10 md:h-10" />
                        SHARE TO BOOST RANK
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </section>

            <section id="leaderboard" className="w-full space-y-8 md:space-y-12 scroll-mt-24">
              <div className="flex flex-col items-center text-center space-y-2">
                <h2 className="text-2xl md:text-6xl font-black tracking-tight" style={{ color: GLOBAL_SETTINGS.textColor }}>Activity Feed</h2>
                <div className="flex items-center gap-3 px-4 py-1.5 rounded-full border bg-white shadow-sm" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
                     <div className="w-2 h-2 rounded-full animate-pulse shadow-[0_0_8px_rgba(184,144,90,0.8)]" style={{ backgroundColor: GLOBAL_SETTINGS.goldColor }}></div>
                     <span className="text-[9px] md:text-xs font-black uppercase tracking-[0.2em] opacity-40">Sync Active</span>
                </div>
              </div>
              
              <div className="w-full">
                <ParticipantList 
                  participants={participants} 
                  onVote={handleVote} 
                />
              </div>
            </section>

            {/* Hall of Fame / Previous Winners */}
            <section id="archive" className="w-full space-y-8 md:space-y-12 scroll-mt-24">
               <div className="text-center space-y-2">
                 <h2 className="text-2xl md:text-6xl font-black tracking-tight" style={{ color: GLOBAL_SETTINGS.textColor }}>Hall of Fame</h2>
                 <p className="text-[11px] md:text-xl font-medium opacity-40 max-w-2xl mx-auto">Celebrating our lucky weekly champions.</p>
               </div>
               <WinnerArchive />
            </section>
          </>
        )}
      </main>

      <WinnerAnimation 
        status={state.systemStatus} 
        participants={participants} 
        onComplete={(winner) => {
          setLastWinner(winner);
        }}
      />

      {/* Floating Action Hub (Repositioned for Shopify Menu) */}
      <div 
        className="fixed bottom-[84px] inset-x-4 z-40 md:hidden bg-white/95 backdrop-blur-2xl border-2 rounded-[2rem] px-6 py-4 flex justify-between items-center shadow-[0_-10px_30px_rgba(0,0,0,0.08)] transition-all animate-in slide-in-from-bottom-8 duration-700" 
        style={{ borderColor: GLOBAL_SETTINGS.borderColor }}
      >
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex flex-col items-center gap-1 opacity-40 hover:opacity-100 transition-opacity">
           <Zap className="w-5 h-5" />
           <span className="text-[8px] font-black uppercase tracking-widest">Draw</span>
        </button>
        <button 
          onClick={() => document.getElementById('leaderboard')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-col items-center gap-1 opacity-40 hover:opacity-100 transition-opacity"
        >
           <TrendingUp className="w-5 h-5" />
           <span className="text-[8px] font-black uppercase tracking-widest">Rank</span>
        </button>
        <button 
           onClick={() => navigator.share?.({ title: 'Glow Giveaway', url: shareUrl })}
           className="bg-black text-white p-4 rounded-full -mt-12 shadow-2xl border-4 border-white active:scale-95 transition-transform"
        >
           <Share2 className="w-6 h-6" />
        </button>
        <button onClick={() => document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth' })} className="flex flex-col items-center gap-1 opacity-40 hover:opacity-100 transition-opacity">
           <Archive className="w-5 h-5" />
           <span className="text-[8px] font-black uppercase tracking-widest">Winners</span>
        </button>
        <button onClick={() => copyToClipboard(shareUrl)} className="flex flex-col items-center gap-1 opacity-40 hover:opacity-100 transition-opacity">
           <Copy className="w-5 h-5" />
           <span className="text-[8px] font-black uppercase tracking-widest">Link</span>
        </button>
      </div>

      <div className="hidden md:flex fixed bottom-10 right-10 z-40 flex-col gap-4">
        <button 
          onClick={() => navigator.share?.({ title: 'Glow Giveaway', url: shareUrl })}
          className="bg-white p-5 rounded-full shadow-2xl border-2 border-gray-50 active:scale-90 transition-all hover:bg-[#0A0A0A] hover:text-white"
          style={{ color: GLOBAL_SETTINGS.textColor }}
        >
          <Share2 className="w-6 h-6" />
        </button>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-white p-5 rounded-full shadow-2xl active:scale-90 transition-all"
          style={{ backgroundColor: GLOBAL_SETTINGS.textColor }}
        >
          <Zap className="w-6 h-6 fill-current" style={{ color: GLOBAL_SETTINGS.goldColor }} />
        </button>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
