import React from 'react';

export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 min-h-[40vh]">
      <div className="w-16 h-16 rounded-full border-4 border-tarot-light/20 border-t-gold-500 animate-spin mb-8"></div>
      <p className="font-playfair animate-pulse font-semibold text-xl text-tarot-text">
        Lendo as energias cósmicas...
      </p>
    </div>
  );
}
