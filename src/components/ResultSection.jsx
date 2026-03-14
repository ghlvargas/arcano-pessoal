import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function ResultSection({ result, userName }) {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 150 } }
  };

  const cleanText = (text) => text.replace(/&nbsp;/g, ' ');

  // Força (8) e Justiça (11) têm imagens invertidas neste sistema
  const getImageNumber = (num) => {
    if (num === 8) return 11;
    if (num === 11) return 8;
    return num;
  };

  const imagePath = `https://wsrv.nl/?url=steve-p.org/cards/pix/RWSa-T-${String(getImageNumber(result.number)).padStart(2, '0')}.png`; 

  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const grayscaleLayer = el.querySelector('.grayscale-layer');
    if (grayscaleLayer) {
      grayscaleLayer.style.opacity = '1';
      grayscaleLayer.style.maskImage = `radial-gradient(circle 120px at ${x}% ${y}%, black 50%, transparent 100%)`;
      grayscaleLayer.style.webkitMaskImage = `radial-gradient(circle 120px at ${x}% ${y}%, black 50%, transparent 100%)`;
    }
  };

  const handleMouseLeave = (e) => {
    const grayscaleLayer = e.currentTarget.querySelector('.grayscale-layer');
    if (grayscaleLayer) {
      grayscaleLayer.style.opacity = '0';
    }
  };

  return (
    <motion.section 
      variants={containerVars} 
      initial="hidden" 
      animate="show" 
      className="w-full max-w-6xl mx-auto px-4 mt-8 flex flex-col items-center"
    >
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 justify-center w-full mb-16">
        {/* Imagem */}
        <motion.div variants={itemVars} className="flex-1 w-full relative flex justify-center md:justify-end">
          <div 
            className="bg-[#F2EFE6] p-2.5 panel-shadow relative group cursor-crosshair mx-auto w-[320px] h-[550px] rounded-[4px] flex items-center justify-center overflow-hidden"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Foto Colorida - Base */}
            <img 
              src={imagePath} 
              alt={result.name}
              className="w-full h-full object-cover border border-tarot-light/10 rounded-lg shadow-sm"
              crossOrigin="anonymous"
            />
            {/* Camada Grayscale - Topo, Mask Brush */}
            <img 
              src={imagePath} 
              alt={result.name}
              className="grayscale-layer absolute top-[10px] left-[10px] right-[10px] bottom-[10px] w-[calc(100%-20px)] h-[calc(100%-20px)] object-cover grayscale opacity-0 transition-opacity duration-300 pointer-events-none rounded-lg"
              crossOrigin="anonymous"
            />
          </div>
        </motion.div>

        {/* Info Container Horizontal Topo */}
        <motion.div variants={itemVars} className="flex-1 w-full flex flex-col justify-center items-center text-center">
          <motion.div variants={itemVars} className="mb-6">
            <span className="inline-flex items-center justify-center border border-gold-400 px-8 py-3 rounded-[3px] uppercase tracking-[0.15em] text-[10px] font-bold text-gold-500 font-montserrat shadow-sm bg-white/50">
              {cleanText(result?.keywords || "Tabela de Bongo")}
            </span>
          </motion.div>

          <motion.div variants={itemVars} className="flex items-center justify-center gap-3 mb-6">
            <span className="font-playfair text-2xl md:text-3xl text-tarot-light">
              {result.number}
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-tarot-text leading-tight uppercase" style={{ fontFamily: "'Skranji', system-ui" }}>
              {cleanText(result?.name || "O Arcano")}
            </h2>
          </motion.div>

          <motion.div variants={itemVars} className="w-12 h-[2px] bg-gold-500 mb-8 mx-auto" />

          <motion.p variants={itemVars} className="font-montserrat uppercase tracking-[0.2em] text-[9px] font-bold text-tarot-light mb-2">
            A Energia Regente de
          </motion.p>
          <motion.p variants={itemVars} className="font-playfair font-bold text-3xl md:text-4xl text-tarot-text/90">
            {userName}
          </motion.p>
        </motion.div>
      </div>

      {/* Lista Abaixo */}
      <motion.div variants={itemVars} className="w-full mt-4 mb-16">
        <motion.ul variants={containerVars} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 font-montserrat">
          {result?.advices?.map((adv, idx) => (
            <motion.li 
              key={idx} 
              variants={itemVars} 
              className="text-sm text-tarot-text flex items-start gap-3 bg-[#F9F8F5] border border-tarot-light/10 px-6 py-5 shadow-sm rounded-[4px] h-full"
            >
              <span className="text-gold-400 mt-1 text-2xl leading-none">✧</span>
              <span className="text-left w-full leading-relaxed">{cleanText(adv)}</span>
            </motion.li>
          ))}
          {(!result?.advices || result.advices.length === 0) && (
            <li className="text-sm text-tarot-light italic col-span-full text-center py-6 bg-white/50 border border-tarot-light/10">Sem diretrizes catalogadas para este arcano.</li>
          )}
        </motion.ul>
      </motion.div>

    </motion.section>
  );
}
