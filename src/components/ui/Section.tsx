/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ 
  children, 
  className = "", 
  containerClassName = "",
  id 
}) => {
  return (
    <section id={id} className={`px-6 py-12 ${className}`}>
      <div className={`max-w-2xl mx-auto ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
};
