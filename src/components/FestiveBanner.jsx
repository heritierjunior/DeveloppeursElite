import React, { useState, useEffect } from 'react';

const FestiveBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Expiration date: 02/01/2027 (January 2nd, 2027)
    const expiryDate = new Date('2027-01-02T00:00:00');
    const now = new Date();

    if (now < expiryDate) {
      setIsVisible(true);
    }
  }, []);

  if (!isVisible) return null;

  return (
    <div className="w-full pt-24 lg:pt-28 pb-4 bg-paper dark:bg-luma-dark transition-colors duration-500">
      <div className="w-full max-w-[90rem] mx-auto px-5 sm:px-8 xl:px-10">
        <div className="relative w-full overflow-hidden rounded-[2.5rem] shadow-2xl border border-line dark:border-white/10 aspect-[21/9] sm:aspect-[2.8/1] group">
          <img
            src="/noel-banner.jpeg"
            alt="Joyeux Noël et Bonne Année 2027"
            className="w-full h-full object-contain bg-[#120E1E] group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </div>
  );
};

export default FestiveBanner;
