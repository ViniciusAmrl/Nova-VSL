/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
  showIcon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  className = "", 
  variant = 'primary',
  showIcon = true
}) => {
  const baseStyles = "w-full font-sans font-extrabold py-5 rounded-2xl shadow-lg flex items-center justify-center gap-2 text-xl uppercase tracking-wider transition-all";
  const variants = {
    primary: "bg-pumpkin text-white shadow-pumpkin/20",
    secondary: "bg-white text-pumpkin border-2 border-pumpkin shadow-none"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
      {showIcon && <ArrowRight className="w-6 h-6" />}
    </motion.button>
  );
};
