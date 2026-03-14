import React, { useState } from 'react';
import { MoonStar, Info } from 'lucide-react';

export default function InputSection({ onSubmit }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length > 2) {
      onSubmit(name);
    }
  };

  return (
    <section className="w-full max-w-2xl mx-auto px-4 mt-8 flex flex-col items-center">
      <h2 className="font-playfair font-light text-xl md:text-2xl text-tarot-text text-center mb-12">
        Descubra a carta que rege a energia da sua alma.
      </h2>

      <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome completo"
          className="w-full md:w-4/5 bg-transparent border-b-2 border-tarot-text/20 focus:border-gold-500 text-center font-playfair font-bold text-2xl md:text-3xl py-4 mb-10 outline-none transition-colors placeholder:text-tarot-light/40"
        />

        <div className="w-full bg-[#EBEAE4] border border-tarot-light/10 p-6 rounded-sm mb-12 font-montserrat flex flex-col md:flex-row gap-6">
          <div className="flex-1 flex gap-3 text-left">
            <Info className="min-w-[20px] w-5 h-5 text-gold-500 mt-0.5" strokeWidth={1.2} />
            <p className="text-[11px] md:text-xs text-tarot-text leading-relaxed">
              <strong className="block mb-1">Nomes de Registro:</strong>
              Utilize exata e unicamente o nome de solteiro(a) ou de batismo.
            </p>
          </div>
          <div className="flex-1 flex gap-3 text-left">
            <Info className="min-w-[20px] w-5 h-5 text-gold-500 mt-0.5" strokeWidth={1.2} />
            <p className="text-[11px] md:text-xs text-tarot-text leading-relaxed">
              <strong className="block mb-1">Sufixos:</strong>
              Títulos como Jr., Filho, Neto, não devem ser inseridos sob hipótese alguma.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={name.trim().length < 3}
          className="bg-tarot-text text-white px-10 py-5 flex items-center gap-3 uppercase tracking-[0.2em] text-xs font-bold font-montserrat hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          <MoonStar size={18} strokeWidth={1.2} className="group-hover:rotate-12 transition-transform" />
          Revelar Arcano
        </button>
      </form>
    </section>
  );
}
