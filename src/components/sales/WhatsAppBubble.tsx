/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface WhatsAppBubbleProps {
  text: string;
  time: string;
  author: string;
}

export const WhatsAppBubble: React.FC<WhatsAppBubbleProps> = ({ text, time, author }) => {
  return (
    <div className="flex flex-col items-start gap-2">
      <div className="whatsapp-bubble">
        <p className="mb-2">{text}</p>
        <div className="flex justify-end items-center gap-1 text-[10px] text-graphite/40 font-sans">
          <span>{time}</span>
          <CheckCircle2 className="w-3 h-3 text-blue-400" />
        </div>
      </div>
      <span className="text-xs font-sans font-bold text-graphite/50 ml-2">— {author}</span>
    </div>
  );
};
