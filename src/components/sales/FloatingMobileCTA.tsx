import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap } from 'lucide-react';

export const FloatingMobileCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offersSection = document.getElementById('ofertas');
      if (offersSection) {
        const rect = offersSection.getBoundingClientRect();
        // Show button when the top of the offers section is visible or above the viewport
        // And hide it if we are at the very top of the page
        if (rect.top <= window.innerHeight && window.scrollY > 500) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToVip = () => {
    const offersSection = document.getElementById('ofertas');
    if (offersSection) {
      offersSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 w-full p-4 z-[90] md:hidden"
        >
          <button
            onClick={scrollToVip}
            className="w-full bg-pumpkin text-white font-sans font-black py-4 rounded-2xl shadow-[0_-8px_30px_rgba(242,125,38,0.3)] flex items-center justify-center gap-3 active:scale-95 transition-transform"
          >
            <Zap className="w-5 h-5 fill-current animate-pulse" />
            QUERO O PLANO VIP AGORA
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
