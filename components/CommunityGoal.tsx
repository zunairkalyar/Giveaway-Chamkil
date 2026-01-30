
import React, { useState, useEffect, useRef } from 'react';
import { Target, Users, Gift, Sparkles, Star, Trophy } from 'lucide-react';
import { GLOBAL_SETTINGS } from '../constants';

interface CommunityGoalProps {
  currentParticipants: number;
  target: number;
  prizeValue: number;
}

export const CommunityGoal: React.FC<CommunityGoalProps> = ({ currentParticipants, target, prizeValue }) => {
  const progress = Math.min((currentParticipants / target) * 100, 100);
  const [displayPrice, setDisplayPrice] = useState(11.25);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const startValue = displayPrice;
    const endValue = prizeValue;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = startValue + (endValue - startValue) * easedProgress;
      setDisplayPrice(currentVal);
      if (progress < 1) animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => { if (animationRef.current) cancelAnimationFrame(animationRef.current); };
  }, [prizeValue]);

  return (
    <div className="w-full bg-white border rounded-2xl md:rounded-[3rem] p-0.5 shadow-sm" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
      <div className="rounded-[1rem] md:rounded-[2.75rem] p-4 md:p-12 lg:p-16" style={{ backgroundColor: `${GLOBAL_SETTINGS.secondaryBg}40` }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-center">
          <div className="space-y-3 md:space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 text-white px-3 md:px-5 py-1 md:py-2 rounded-full text-[7px] md:text-xs font-black uppercase tracking-widest" style={{ backgroundColor: GLOBAL_SETTINGS.textColor }}>
              <Target className="w-3 h-3 md:w-3.5 md:h-3.5" style={{ color: GLOBAL_SETTINGS.goldColor }} />
              Milestone Tracker
            </div>
            <h2 className="text-lg md:text-5xl font-black leading-tight tracking-tight" style={{ color: GLOBAL_SETTINGS.textColor }}>
              Unlock Bonus Draw at <span className="italic" style={{ color: GLOBAL_SETTINGS.goldColor }}>{target.toLocaleString()}!</span>
            </h2>
            <div className="space-y-2 md:space-y-4">
               <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 mt-1 rounded-full flex-shrink-0" style={{ backgroundColor: GLOBAL_SETTINGS.goldColor }}></div>
                  <p className="text-[10px] md:text-base font-medium opacity-70 leading-relaxed">
                    <strong className="text-black">Sparkle Pool:</strong> Active now. Random winner.
                  </p>
               </div>
               <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 mt-1 rounded-full flex-shrink-0" style={{ backgroundColor: GLOBAL_SETTINGS.goldColor }}></div>
                  <p className="text-[10px] md:text-base font-medium opacity-70 leading-relaxed">
                    <strong className="text-black">Fan Fav Pool:</strong> Triggers at 1,000 entries.
                  </p>
               </div>
            </div>
          </div>
          
          <div className="space-y-4 md:space-y-10 bg-white p-6 md:p-12 rounded-[1.5rem] md:rounded-[3rem] border shadow-2xl relative overflow-hidden" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
            <div className="absolute top-0 right-0 p-3 opacity-5 pointer-events-none">
              <Users className="w-16 md:w-32 h-16 md:h-32 -rotate-12" />
            </div>
            
            <div className="flex flex-row items-center justify-between gap-3 relative z-10">
              <div className="space-y-0.5 text-left">
                <span className="text-[7px] md:text-[9px] font-black uppercase tracking-widest block opacity-40">Participation Velocity</span>
                <span className="text-xl md:text-5xl font-black tracking-tightest tabular-nums" style={{ color: GLOBAL_SETTINGS.textColor }}>
                  {currentParticipants.toLocaleString()} 
                  <span className="text-[8px] md:text-sm font-bold opacity-30 ml-2">/ {target.toLocaleString()}</span>
                </span>
              </div>
              <div className="text-white px-3 md:px-6 py-2 md:py-4 rounded-xl font-black text-[10px] md:text-2xl shadow-xl flex items-center gap-2" style={{ backgroundColor: GLOBAL_SETTINGS.goldColor }}>
                <Star className="w-4 h-4 md:w-6 md:h-6 fill-current text-white" />
                {Math.round(progress)}%
              </div>
            </div>
            
            {/* Enhancement 3: Interactive Progress Bar with Milestones */}
            <div className="space-y-2 relative z-10 pt-4 md:pt-6">
              <div className="relative h-4 md:h-8 w-full bg-gray-50 rounded-full overflow-hidden p-0.5 border shadow-inner" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
                <div 
                  className="h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-end px-1 relative"
                  style={{ width: `${progress}%`, backgroundColor: GLOBAL_SETTINGS.textColor }}
                >
                </div>

                {/* Milestone 50% Marker */}
                <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-gray-200 z-10">
                   <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-30">
                      <Gift className="w-3 h-3 md:w-4 md:h-4" />
                   </div>
                </div>

                {/* Milestone 100% Marker */}
                <div className="absolute top-0 bottom-0 right-0 w-1 bg-gold-500 z-10">
                   <div className="absolute -top-6 right-0 flex flex-col items-end opacity-50">
                      <Trophy className="w-3 h-3 md:w-4 md:h-4" style={{ color: GLOBAL_SETTINGS.goldColor }} />
                   </div>
                </div>
              </div>
              
              <div className="flex justify-between text-[7px] md:text-[9px] font-black uppercase tracking-widest opacity-30 px-1">
                 <span>Start</span>
                 <span>500 (Early Bird)</span>
                 <span>1,000 (Goal)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
