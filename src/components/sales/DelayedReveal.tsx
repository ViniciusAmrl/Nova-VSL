/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface DelayedRevealProps {
  children: React.ReactNode;
  delaySeconds: number;
  storageKey?: string;
}

export const DelayedReveal: React.FC<DelayedRevealProps> = ({ 
  children, 
  delaySeconds, 
  storageKey = 'vsl_revealed' 
}) => {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    // Check if it was already revealed in a previous session
    const hasBeenRevealed = localStorage.getItem(storageKey);
    if (hasBeenRevealed === 'true') {
      setIsRevealed(true);
      return;
    }

    // Set timer for reveal
    const timer = setTimeout(() => {
      setIsRevealed(true);
      localStorage.setItem(storageKey, 'true');
    }, delaySeconds * 1000);

    return () => clearTimeout(timer);
  }, [delaySeconds, storageKey]);

  return (
    <AnimatePresence>
      {isRevealed && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
