import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, CodeXml } from 'lucide-react';

export default function ContactPopup({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          {/* Overlay Escuro com Blur */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          ></motion.div>

          {/* Modal Pitch Ajude o Criador */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.3, bounce: 0.1 }}
            className="relative bg-[#F9F8F5] w-full max-w-[800px] rounded-[4px] shadow-2xl overflow-hidden panel-border flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-tarot-dark px-8 py-6 relative flex-shrink-0">
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 text-gray-400 hover:text-gold-500 transition-colors"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
              <h2 className="font-playfair font-black text-3xl md:text-5xl text-white pt-2 leading-tight md:whitespace-nowrap">
                Curtiu o que viu por aqui?
              </h2>
            </div>
            
            {/* Corpo do Texto com Scroll */}
            <div className="px-8 py-8 font-montserrat text-tarot-text overflow-y-auto space-y-8 flex-grow">              
              <p className="text-sm md:text-base leading-relaxed text-tarot-dark/80 mt-2">
                Se o meu projeto te ajudou ou se você sentiu verdade no que eu faço, a melhor forma de fortalecer essa jornada e me ajudar a continuar criando é me chamando para desenvolver uma solução tecnológica para você ou agendar um atendimento.
              </p>

              <div className="border-t border-tarot-light/20 pt-8 mt-4">
                <h3 className="font-playfair font-bold text-2xl mb-6 text-tarot-dark">
                  No que eu posso colocar a mão hoje para te ajudar?
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <a href="https://wa.me/5511939225533?text=Olá!%20Vim%20pelo%20Arcano%20Pessoal%20e%20quero%20te%20contratar%20para%20desenvolvimento%20de%20sistemas." target="_blank" rel="noopener noreferrer" className="group bg-white p-6 rounded-[4px] shadow-sm border border-tarot-light/5 hover:border-gold-500 hover:shadow-md transition-all duration-300">
                    <CodeXml size={28} className="text-gold-500 mb-4 group-hover:scale-110 transition-transform" strokeWidth={1} />
                    <h4 className="font-bold text-tarot-dark group-hover:text-gold-600 transition-colors mb-2 uppercase tracking-wide text-xs">Desenvolvimento de Sistemas</h4>
                    <p className="text-sm leading-relaxed text-tarot-dark/70">
                      Você precisa de uma ferramenta digital? Eu construo sistemas e softwares sob medida com foco na solução real.
                    </p>
                  </a>

                  <a href="https://wa.me/5511939225533?text=Olá!%20Vim%20pelo%20Arcano%20Pessoal%20e%20gostaria%20de%20um%20atendimento%20espiritual." target="_blank" rel="noopener noreferrer" className="group bg-white p-6 rounded-[4px] shadow-sm border border-tarot-light/5 hover:border-gold-500 hover:shadow-md transition-all duration-300">
                    <Sparkles size={28} className="text-gold-500 mb-4 group-hover:scale-110 transition-transform" strokeWidth={1} />
                    <h4 className="font-bold text-tarot-dark group-hover:text-gold-600 transition-colors mb-2 uppercase tracking-wide text-xs">Clareza e Equilíbrio</h4>
                    <p className="text-sm leading-relaxed text-tarot-dark/70">
                      Tarot, radiestesia e limpezas energéticas. Para olhar as energias com seriedade e buscar um norte diário.
                    </p>
                  </a>
                </div>
              </div>

              <div className="pt-4 text-center">
                <p className="font-playfair text-xl text-tarot-dark/80 mb-2">Bora trocar uma ideia?</p>
                <p className="text-sm leading-relaxed text-tarot-dark/70 max-w-lg mx-auto">
                  Ao contratar meu serviço, você não só resolve um problema seu, mas garante que esse criador aqui continue produzindo e entregando o seu melhor de forma independente.
                </p>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="bg-white px-8 py-6 border-t border-tarot-light/10 flex-shrink-0">
              <a 
                href="https://wa.me/5511939225533?text=Olá!%20Vim%20pelo%20Arcano%20Pessoal%20e%20gostaria%20de%20trocar%20uma%20ideia%20sobre%20seus%20serviços." 
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-tarot-dark text-white font-bold uppercase tracking-[0.2em] text-xs py-5 rounded-[4px] shadow-md hover:bg-gold-500 hover:text-white transition-all duration-300"
              >
                <Send size={16} />
                VAMOS CONSTRUIR JUNTOS
              </a>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
