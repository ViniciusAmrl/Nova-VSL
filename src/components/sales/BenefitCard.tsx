/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface BenefitCardProps {
  icon: LucideIcon;
  title: string;
  desc: string;
  index: number;
}

export const BenefitCard: React.FC<BenefitCardProps> = React.memo(({ icon: Icon, title, desc, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-sage/10"
    >
      <div className="w-12 h-12 bg-sage/10 rounded-xl flex items-center justify-center shrink-0">
        <Icon className="w-6 h-6 text-sage" />
      </div>
      <div>
        <h3 className="text-lg mb-1">{title}</h3>
        <p className="text-graphite/70 leading-snug">{desc}</p>
      </div>
    </motion.div>
  );
});
