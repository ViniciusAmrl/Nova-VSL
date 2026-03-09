import React, { useEffect } from 'react';

interface VSLPlayerProps {
  playerId: string;
  maxWidth?: string;
}

export const VSLPlayer: React.FC<VSLPlayerProps> = ({ playerId, maxWidth = '400px' }) => {
  useEffect(() => {
    // ConverteAI Player Script
    const s = document.createElement("script");
    s.src = "https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js";
    s.async = true;
    document.head.appendChild(s);
    
    return () => {
      // We don't necessarily want to remove the script if multiple players exist,
      // but for a single-page sales letter, it's usually fine.
      // However, removing it might break things if the user navigates back.
      // In this app, it's a single page, so it's safe.
    };
  }, []);

  const embedHtml = `
    <div id="ifr_${playerId}_wrapper" style="margin: 0 auto; width: 100%; max-width: ${maxWidth};">
      <div style="position: relative; padding: 177.77777777777777% 0 0 0;" id="ifr_${playerId}_aspect">
        <iframe 
          frameborder="0" 
          allowfullscreen 
          src="about:blank" 
          id="ifr_${playerId}" 
          style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" 
          referrerpolicy="origin" 
          onload="this.onload=null, this.src='https://scripts.converteai.net/5424b261-879a-442a-bd1c-6d611f84f856/players/${playerId}/v4/embed.html' + (location.search || '?') + '&vl=' + encodeURIComponent(location.href)"
        ></iframe>
      </div>
    </div>
  `;

  return (
    <div 
      className="mb-6 shadow-2xl rounded-3xl overflow-hidden mx-auto"
      style={{ maxWidth }}
      dangerouslySetInnerHTML={{ __html: embedHtml }}
    />
  );
};
