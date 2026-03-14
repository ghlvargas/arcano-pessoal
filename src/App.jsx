import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import Header from './components/Header';
import Footer from './components/Footer';
import InputSection from './components/InputSection';
import LoadingState from './components/LoadingState';
import ResultSection from './components/ResultSection';
import StoryGenerator from './components/StoryGenerator';
import ContactPopup from './components/ContactPopup';
import { calculateBongo, getShortName } from './utils/BongoLogic';
import arcanosData from './data/arcanos_db.json';

export default function App() {
  const [step, setStep] = useState('input'); // input, loading, result
  const [userName, setUserName] = useState('');
  const [shortUserName, setShortUserName] = useState('');
  const [resultArcano, setResultArcano] = useState(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const storyRef = useRef(null);

  const handleReveal = (nameStr) => {
    setUserName(nameStr);
    setShortUserName(getShortName(nameStr));
    setStep('loading');

    // Simulate cosmic reading API/delay 
    setTimeout(() => {
      let bongoNumber = calculateBongo(nameStr);
      // Na Gematria reduzida, 22 e 0 correspondem à mesma essência arcana (O Louco)
      if (bongoNumber === 22) bongoNumber = 0;

      const arcano = arcanosData.find(a => a.number === bongoNumber);
      
      // Fallback in case of missing data (e.g. 0 vs 22 for O Louco)
      if (arcano) {
        setResultArcano(arcano);
      } else {
        // Fallback or generic arcano
        setResultArcano(arcanosData[0]); 
      }
      
      setStep('result');
    }, 3000);
  };

  const handleReset = () => {
    setUserName('');
    setShortUserName('');
    setResultArcano(null);
    setStep('input');
  };

  const handleShare = async () => {
    if (!storyRef.current) return;
    
    try {
      const canvas = await html2canvas(storyRef.current, {
        scale: 2, 
        backgroundColor: '#F7F5F0',
        useCORS: true,
        allowTaint: true
      });
      
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      
      // Converter data URL em Blob para forçar nome correto no download
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      const safeName = shortUserName.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
      link.download = `arcano_${safeName}.jpg`;
      link.href = blobUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (err) {
      console.error('Falha ao gerar Story:', err);
      alert("Houve um erro ao gerar a imagem. Tente novamente.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative w-full overflow-x-hidden">
      <Header 
        showActions={step === 'result'} 
        onShare={handleShare} 
        onReset={handleReset} 
      />

      <main className="flex-grow w-full flex flex-col justify-center py-4">
        {step === 'input' && <InputSection onSubmit={handleReveal} />}
        {step === 'loading' && <LoadingState />}
        {step === 'result' && resultArcano && (
          <ResultSection 
            result={resultArcano} 
            userName={shortUserName} 
          />
        )}
      </main>

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      
      <ContactPopup isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      {step === 'result' && resultArcano && (
        <StoryGenerator ref={storyRef} result={resultArcano} userName={shortUserName} />
      )}
    </div>
  );
}
