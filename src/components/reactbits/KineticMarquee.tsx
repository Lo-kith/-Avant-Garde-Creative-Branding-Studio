import React from 'react';

interface KineticMarqueeProps {
  items: string[];
  speed?: number;
  reverse?: boolean;
}

export const KineticMarquee: React.FC<KineticMarqueeProps> = ({ items, reverse = false }) => {
  return (
    <div className="relative overflow-hidden w-full py-6 select-none border-y border-zinc-800 bg-zinc-950/60">
      <div className={`flex whitespace-nowrap space-x-12 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-8 shrink-0">
            <span className="font-display text-4xl sm:text-6xl font-extrabold tracking-tighter uppercase text-white hover:text-[#ff3b00] transition-colors">
              {item}
            </span>
            <span className="w-3 h-3 rounded-full bg-[#ff3b00]" />
          </div>
        ))}
      </div>
    </div>
  );
};
