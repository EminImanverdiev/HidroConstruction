import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeBandProps {
  items: string[];
  speedSeconds?: number;
  variant?: 'gold' | 'dark';
}

export const MarqueeBand: React.FC<MarqueeBandProps> = ({
  items,
  speedSeconds = 28,
  variant = 'gold',
}) => {
  const duplicated = [...items, ...items];
  const isGold = variant === 'gold';

  return (
    <div
      className={`relative overflow-hidden py-4 select-none border-y ${
        isGold
          ? 'bg-[#E7B73B] text-[#090B0F] border-[#d69f1f]'
          : 'bg-[#090B0F] text-white border-[#E7B73B]/20'
      }`}
    >
      <motion.div
        className="flex w-max items-center gap-8"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: speedSeconds,
        }}
      >
        {duplicated.map((label, idx) => (
          <div key={idx} className="flex items-center gap-8 shrink-0">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] whitespace-nowrap">
              {label}
            </span>
            <span
              className={`w-2 h-2 rotate-45 shrink-0 ${
                isGold ? 'bg-[#090B0F]/70' : 'bg-[#E7B73B]'
              }`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
