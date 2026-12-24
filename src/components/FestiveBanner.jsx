import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const FestiveBanner = () => {
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Expiration date: 02/01/2027 (January 2nd, 2027)
    const expiryDate = new Date('2027-01-02T00:00:00');
    const now = new Date();

    if (now < expiryDate) {
      // Check if user already closed it this session
      const dismissed = sessionStorage.getItem('festive_banner_dismissed');
      if (!dismissed) {
        setIsVisible(true);
      }
    }
  }, []);

  if (!isVisible) return null;

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('festive_banner_dismissed', 'true');
  };

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-500">
      <div className="relative bg-[#120E1E] border border-[#9E7AFF]/30 rounded-[3rem] p-6 sm:p-10 max-w-2xl w-full shadow-[0_0_50px_rgba(158,122,255,0.25)] overflow-hidden text-center text-white">
        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#9E7AFF]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#00ff88]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white/80 flex items-center justify-center transition-all z-20 cursor-pointer"
          title="Fermer"
        >
          <i className="fa-solid fa-xmark text-lg"></i>
        </button>

        {/* Festive Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/30 text-[#00ff88] text-[10px] font-black uppercase tracking-[0.3em] mb-6 shadow-sm relative z-10">
          <i className="fa-solid fa-snowflake animate-spin"></i>
          {language === 'en' ? 'Happy Holidays & New Year 2027' : 'Joyeuses Fêtes & Bonne Année 2027'}
        </div>

        <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight uppercase italic mb-4 relative z-10">
          {language === 'en' ? 'Develite Tech Wishes You the Best!' : 'Develite Tech vous souhaite le meilleur !'}
        </h2>

        <p className="text-sm text-white/70 max-w-lg mx-auto mb-8 font-medium italic relative z-10">
          {language === 'en'
            ? 'May this festive season bring innovation, success, and prosperity to all your projects.'
            : 'Que cette période de fêtes apporte innovation, succès et prospérité à tous vos projets numériques.'}
        </p>

        {/* Festive Image Banner */}
        <div className="relative rounded-[2.5rem] overflow-hidden border border-white/25 shadow-2xl mb-8 aspect-[16/10] bg-black/40 z-10">
          <img
            src="/noel-banner.jpeg"
            alt="Joyeux Noël et Bonne Année"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>

        <button
          onClick={handleClose}
          className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#9E7AFF] to-[#53B1FD] text-white font-black text-xs uppercase tracking-[0.2em] px-10 py-4.5 rounded-2xl hover:opacity-90 transition-all shadow-xl active:scale-95 cursor-pointer relative z-10"
        >
          <span>{language === 'en' ? 'Explore Platform' : 'Découvrir la Matrice'}</span>
          <i className="fa-solid fa-arrow-right text-xs"></i>
        </button>
      </div>
    </div>
  );
};

export default FestiveBanner;
