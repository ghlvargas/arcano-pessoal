import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Share2 } from 'lucide-react';

const SKRANJI = { fontFamily: "'Skranji', system-ui" };

const titleLetters = "Arcano Pessoal".split("");

const letterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, type: "spring", stiffness: 200, damping: 12 }
  })
};

export default function Header({ showActions, onShare, onReset }) {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (showActions) {
      const timer = setTimeout(() => setShowTooltip(true), 5000);
      return () => clearTimeout(timer);
    } else {
      setShowTooltip(false);
    }
  }, [showActions]);

  return (
    <header className={`w-full max-w-7xl mx-auto flex flex-col ${showActions ? 'md:flex-row items-center justify-between' : 'items-center justify-center'} pt-10 pb-6 px-6`}>
      <div className="flex flex-col items-center mb-6 md:mb-0">
        <h1
          className="text-5xl md:text-6xl pb-1 bg-gradient-to-r from-[#8B6914] via-[#DCA740] to-[#8B6914] bg-[length:200%_auto] animate-bg-pan bg-clip-text text-transparent flex"
          style={SKRANJI}
        >
          {titleLetters.map((letter, i) => (
            <motion.span
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={letterVariants}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </h1>
        <span className="font-montserrat tracking-[0.2em] uppercase font-bold text-[10px] md:text-xs text-tarot-light mt-1">
          Tabela Medieval de Bongo
        </span>
      </div>

      {showActions && (
        <div className="flex flex-row items-center gap-3 relative">
          <button 
            onClick={onReset}
            className="flex items-center gap-2 h-10 bg-transparent border border-tarot-dark text-tarot-dark px-4 uppercase tracking-widest text-[10px] font-bold font-montserrat hover:bg-tarot-dark hover:text-white transition-colors"
          >
            <RotateCcw size={14} strokeWidth={2} />
            <span>Nova Consulta</span>
          </button>
          
          <div className="relative group">
            <button 
              onClick={onShare}
              className="flex items-center gap-2 h-10 bg-gold-500 text-white px-4 uppercase tracking-widest text-[10px] font-bold font-montserrat hover:bg-gold-600 transition-colors"
            >
              <Share2 size={14} strokeWidth={2} />
              <span>Compartilhar</span>
            </button>
            {showTooltip && (
              <div
                className="absolute top-full mt-3 left-1/2 -translate-x-1/2 bg-[#E8D5B7] text-[#3D2B1A] text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-[3px] shadow-md whitespace-nowrap font-bold opacity-100 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none z-50"
                style={{ animation: 'tooltip-swing 1.4s ease-in-out infinite' }}
              >
                <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 border-x-[5px] border-x-transparent border-b-[5px] border-b-[#E8D5B7]"></div>
                Poste nos stories!
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
