import React from 'react';
import { Star, BadgeCheck } from 'lucide-react';

interface TestimonialCardProps {
  text: string;
  author: string;
  age: number;
  rating: number;
  avatar: string;
  verified: boolean;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = React.memo(({
  text,
  author,
  age,
  rating,
  avatar,
  verified
}) => {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-black/5 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-sage/20">
          <img src={avatar} alt={author} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
        </div>
        <div>
          <div className="flex items-start gap-1.5">
            <div className="flex flex-col">
              <h4 className="font-bold text-graphite text-base leading-tight">{author} ,</h4>
              <span className="font-bold text-graphite text-sm leading-tight">{age} anos</span>
            </div>
            {verified && (
              <BadgeCheck className="w-4 h-4 text-emerald-500 fill-emerald-50 mt-1" />
            )}
          </div>
          <div className="flex gap-0.5 mt-1">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} 
              />
            ))}
          </div>
        </div>
      </div>
      
      <p className="text-base text-graphite/80 leading-relaxed italic">
        " {text} "
      </p>
      
      <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider mt-auto">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        COMPRA VERIFICADA
      </div>
    </div>
  );
});
