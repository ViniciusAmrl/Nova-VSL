import React, { useState, useEffect } from 'react';
import { Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ScarcityCounterProps {
  storageKey?: string;
}

export const ScarcityCounter: React.FC<ScarcityCounterProps> = ({ 
  storageKey = 'scarcity_vagas' 
}) => {
  const [count, setCount] = useState(7);

  useEffect(() => {
    // Try to recover count from localStorage
    const savedCount = localStorage.getItem(storageKey);
    if (savedCount) {
      const parsed = parseInt(savedCount, 10);
      if (!isNaN(parsed) && parsed >= 2) {
        setCount(parsed);
      }
    }
  }, [storageKey]);

  useEffect(() => {
    if (count <= 2) return;

    // Save current count
    localStorage.setItem(storageKey, count.toString());

    // Intervals: 10s for first drop, then 20s, then random between 15-30s
    let delay = 20000;
    if (count === 7) delay = 10000;
    else if (count === 6) delay = 20000;
    else delay = Math.floor(Math.random() * (30000 - 15000 + 1) + 15000);

    const timer = setTimeout(() => {
      setCount(prev => {
        const next = Math.max(2, prev - 1);
        localStorage.setItem(storageKey, next.toString());
        return next;
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [count, storageKey]);

  return (
    <div className="flex items-center justify-center gap-2 mt-3 text-pumpkin font-sans font-bold text-sm">
      <div className="flex items-center gap-1.5 bg-pumpkin/10 px-3 py-1 rounded-full">
        <Users className="w-4 h-4 animate-bounce" />
        <AnimatePresence mode="wait">
          <motion.span
            key={count}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="tabular-nums"
          >
            Apenas {count} vagas restantes
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
};
