import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

interface Sale {
  name: string;
  location: string;
  plan: string;
}

const SALES_DATA: Sale[] = [
  { name: 'Maria', location: 'São Paulo, SP', plan: 'Plano VIP' },
  { name: 'Ana', location: 'Rio de Janeiro, RJ', plan: 'Plano VIP' },
  { name: 'Carla', location: 'Belo Horizonte, MG', plan: 'Plano Básico' },
  { name: 'Juliana', location: 'Curitiba, PR', plan: 'Plano VIP' },
  { name: 'Mariana', location: 'Porto Alegre, RS', plan: 'Plano VIP' },
  { name: 'Fernanda', location: 'Salvador, BA', plan: 'Plano Básico' },
  { name: 'Beatriz', location: 'Brasília, DF', plan: 'Plano VIP' },
  { name: 'Amanda', location: 'Fortaleza, CE', plan: 'Plano VIP' },
  { name: 'Letícia', location: 'Recife, PE', plan: 'Plano Básico' },
  { name: 'Patrícia', location: 'Goiânia, GO', plan: 'Plano VIP' },
  { name: 'Renata', location: 'Manaus, AM', plan: 'Plano VIP' },
  { name: 'Sueli', location: 'Vitória, ES', plan: 'Plano Básico' },
  { name: 'Tatiane', location: 'Florianópolis, SC', plan: 'Plano VIP' },
  { name: 'Vanessa', location: 'Natal, RN', plan: 'Plano VIP' },
  { name: 'Aline', location: 'Cuiabá, MT', plan: 'Plano Básico' },
];

export const SocialProofNotifications: React.FC = () => {
  const [currentSale, setCurrentSale] = useState<Sale | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasReachedOffers, setHasReachedOffers] = useState(false);

  // Check if user reached the offers section
  useEffect(() => {
    const handleScroll = () => {
      const offersSection = document.getElementById('ofertas');
      if (offersSection) {
        const rect = offersSection.getBoundingClientRect();
        // If the top of the offers section is visible or above the viewport
        if (rect.top <= window.innerHeight) {
          setHasReachedOffers(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showNextSale = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * SALES_DATA.length);
    setCurrentSale(SALES_DATA[randomIndex]);
    setIsVisible(true);

    // Hide after 4 seconds
    setTimeout(() => {
      setIsVisible(false);
    }, 4000);
  }, []);

  useEffect(() => {
    if (!hasReachedOffers) return;

    let timer: NodeJS.Timeout;

    const scheduleNext = () => {
      const delay = Math.floor(Math.random() * (20000 - 15000 + 1) + 15000);
      timer = setTimeout(() => {
        showNextSale();
        scheduleNext();
      }, delay);
    };

    // Initial notification after 2 seconds
    const initialTimer = setTimeout(() => {
      showNextSale();
      scheduleNext();
    }, 2000);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(timer);
    };
  }, [hasReachedOffers, showNextSale]);

  return (
    <div className="fixed bottom-6 left-6 z-[100] pointer-events-none">
      <AnimatePresence>
        {isVisible && currentSale && (
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.8 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-black/5 flex items-center gap-4 max-w-[300px] pointer-events-auto"
          >
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <p className="text-xs font-sans font-bold text-graphite leading-tight">
                {currentSale.name} de {currentSale.location}
              </p>
              <p className="text-[11px] text-graphite/60 font-medium">
                acabou de comprar o <span className="text-emerald-600 font-bold">{currentSale.plan}</span>
              </p>
              <p className="text-[9px] text-emerald-500 font-bold mt-1 uppercase tracking-tighter">
                Compra verificada • agora mesmo
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
