import React from 'react';
import { motion } from 'framer-motion';
import { Moon, CodeXml, HeartHandshake } from 'lucide-react';

export default function Footer({ onOpenContact }) {
  return (
    <footer className="w-full bg-tarot-dark text-white border-t border-gold-500 pt-16 pb-8 px-6 md:px-12 mt-20 relative z-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 font-montserrat text-sm text-gray-300">
        
        {/* Coluna 1: Sobre */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-playfair font-bold text-xl text-white">Arcano Pessoal</h3>
          <p className="leading-relaxed">
            Esta plataforma é um resgate tecnológico e afetivo da sabedoria esotérica, desenvolvida como uma homenagem à obra original de <strong>Giancarlo Kind Schmid (Taroterapia)</strong>. ©® Direitos reservados da lógica original.
          </p>
          <p className="leading-relaxed">
            A arte atemporal apresentada pertence ao imortal Tarot de Rider-Waite-Smith (1909), com ilustrações de <strong>Pamela Colman Smith</strong>, patrimônio de domínio público.
          </p>
          <p className="leading-relaxed">
            A fusão da Numerologia (Gematria) com a Tabela Medieval de Bongo e a Kabbalah revela aspectos profundos da nossa jornada. Qual é o seu Arcano Pessoal?
          </p>
        </div>

        {/* Coluna 2: Serviços e Desenvolvimento */}
        <div className="flex flex-col space-y-12">
          {/* Sub 1: CTA Criador (Substituto de Serviços) */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-playfair font-bold text-xl text-white">Ajude o Criador</h3>
            <button 
              onClick={onOpenContact}
              className="text-left group flex items-start gap-4 bg-white/5 border border-gold-500/20 p-5 rounded-md hover:bg-gold-500/10 hover:border-gold-500/50 transition-all duration-300"
            >
              <HeartHandshake size={28} className="text-gold-500 mt-1 shrink-0" strokeWidth={1.5} />
              <div>
                <span className="font-bold text-lg block text-white group-hover:text-gold-400 transition-colors">
                  Apoie e Contrate Serviços
                </span>
                <span className="text-sm text-gray-400 block mt-2 leading-relaxed">Clique aqui para fortalecer essa jornada independente. Desenvolvimento sob medida, Tarot e Energia.</span>
              </div>
            </button>
          </div>

          {/* Sub 2: Desenvolvimento com Animação Letter-by-Letter */}
          <div className="flex flex-col space-y-4 border-t border-gray-800 pt-8">
            <h3 className="font-playfair font-bold text-xl text-white">Desenvolvimento</h3>
            <div>
              <a href="mailto:sousoul@mojogui.com.br">
                <motion.div 
                  initial="hidden" 
                  whileInView="visible" 
                  viewport={{ once: true }} 
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.04 } }
                  }}
                  className="font-mono text-[#D32F2F] font-black text-4xl block mb-2 tracking-[-0.08em] hover:opacity-80 transition-opacity drop-shadow-sm flex"
                >
                  {"sousoul".split("").map((letter, i) => (
                    <motion.span 
                      key={i} 
                      variants={{
                        hidden: { opacity: 0, scale: 0.5, y: 10 },
                        visible: { opacity: 1, scale: 1, y: 0 }
                      }}
                      transition={{ type: "spring", stiffness: 180, damping: 10 }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.div>
              </a>
              <p className="leading-relaxed">
                Agência de tecnologia, design e desenvolvimento dedicada exclusivamente a impulsionar profissionais e marcas com propósito.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        © 2026 Arcano Pessoal. Todos os direitos reservados. | arcanopessoal.com.br
      </div>
    </footer>
  );
}
