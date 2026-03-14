import React, { forwardRef } from 'react';

const StoryGenerator = forwardRef(({ result, userName }, ref) => {
  if (!result) return null;

  const cleanText = (text) => text.replace(/&nbsp;/g, ' ');

  // Força (8) e Justiça (11) têm imagens invertidas neste sistema
  const getImageNumber = (num) => {
    if (num === 8) return 11;
    if (num === 11) return 8;
    return num;
  };

  const imagePath = `https://wsrv.nl/?url=steve-p.org/cards/pix/RWSa-T-${String(getImageNumber(result.number)).padStart(2, '0')}.png`;

  return (
    <div 
      ref={ref} 
      className="fixed -left-[10000px] top-0 w-[1080px] h-[1920px] bg-[#F7F5F0] flex flex-col items-center justify-center pointer-events-none"
      style={{ isolation: 'isolate' }}
    >
      {/* Background decoration */}
      <div className="absolute inset-8 border-2 border-tarot-light/20"></div>
      
      {/* Container Central */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-20 text-center">
        
        {/* Box Tag Superior */}
        <div className="mb-4 mt-[-100px] pt-[20px]">
          <span className="inline-flex items-center justify-center px-8 py-2 uppercase tracking-[0.2em] text-[20px] font-bold text-gold-600 font-montserrat shadow-none">
            {cleanText(result.keywords || "Tabela de Bongo")}
          </span>
        </div>

        {/* Número e Nome do Arcano inline */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className="font-playfair text-[50px] text-tarot-light leading-none">
            {result.number}
          </span>
          <h1 className="text-[80px] text-tarot-text uppercase tracking-tight" style={{ fontFamily: "'Skranji', system-ui" }}>
            {cleanText(result.name || "O Arcano")}
          </h1>
        </div>

        {/* Separator */}
        <div className="w-24 h-[4px] bg-gold-500 mb-12"></div>

        {/* User Info */}
        <div className="text-center mb-16 flex flex-col gap-4">
          <span className="font-montserrat uppercase tracking-[0.3em] font-bold text-2xl text-tarot-light">
            A energia regente de
          </span>
          <span className="font-playfair font-bold text-[75px] text-tarot-text/90">
            {userName}
          </span>
        </div>

        {/* Imagem Premium com Borda Branca estilo Carta física */}
        <div className="relative w-[650px] bg-white p-4 shadow-2xl border border-gray-200">
           <img 
              src={imagePath} 
              alt={result.name}
              className="w-full h-auto object-cover border border-tarot-light/10"
              crossOrigin="anonymous"
            />
        </div>

        {/* Footer */}
        <div className="absolute bottom-20 w-3/4 flex flex-col items-center border-t-2 border-tarot-light/20 pt-10">
          <span className="font-montserrat tracking-[0.4em] text-tarot-dark/50 text-2xl font-bold">
            ARCANOPESSOAL.COM.BR
          </span>
        </div>
        
      </div>
    </div>
  );
});

export default StoryGenerator;
