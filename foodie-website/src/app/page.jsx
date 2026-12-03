'use client';
import React, { useState, useEffect, useCallback } from 'react';
import SplashPreloader from '@/components/layout/SplashPreloader';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroLazySusan from '@/components/sections/HeroLazySusan';
import SetYourOwnTable from '@/components/sections/SetYourOwnTable';
import FromTheKitchen from '@/components/sections/FromTheKitchen';
import DiningAtFoodie from '@/components/sections/DiningAtFoodie';
import MenuBook3D from '@/components/sections/MenuBook3D';
import BookATable from '@/components/sections/BookATable';
import CocktailReel from '@/components/sections/CocktailReel';
import KineticSpecials from '@/components/sections/KineticSpecials';

export default function HomePage() {
  const [splashState, setSplashState] = useState('visible'); // 'visible' | 'wiping' | 'hidden'
  const [tableCart, setTableCart] = useState({ 'tb-1': 1, 'tb-2': 1 });

  const triggerWipeAndHide = useCallback(() => {
    setSplashState((prev) => (prev === 'hidden' ? 'hidden' : 'wiping'));
  }, []);

  const replaySplash = useCallback(() => {
    setSplashState('visible');
  }, []);

  // Auto-start circular wipe after initial reveal, and hide once wipe completes
  useEffect(() => {
    if (splashState === 'visible') {
      const wipeTimer = setTimeout(() => setSplashState('wiping'), 1800);
      return () => clearTimeout(wipeTimer);
    }
    if (splashState === 'wiping') {
      const hideTimer = setTimeout(() => setSplashState('hidden'), 850);
      return () => clearTimeout(hideTimer);
    }
  }, [splashState]);

  // Allow wheel or touch scroll to dismiss splash immediately so scrolling never feels blocked
  useEffect(() => {
    if (splashState === 'hidden') return;
    const handleUserScroll = () => setSplashState('hidden');
    window.addEventListener('wheel', handleUserScroll, { passive: true });
    window.addEventListener('touchmove', handleUserScroll, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleUserScroll);
      window.removeEventListener('touchmove', handleUserScroll);
    };
  }, [splashState]);

  const addTableItem = (id) => {
    setTableCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const updateTableQty = (id, delta) => {
    setTableCart((prev) => {
      const next = { ...prev };
      const qty = (next[id] || 0) + delta;
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF8F5] font-sans text-[#1A1A1A] selection:bg-[#C8102E] selection:text-white">
      <SplashPreloader state={splashState} onDismiss={triggerWipeAndHide} />
      <Navbar onReplaySplash={replaySplash} />
      <main>
        <HeroLazySusan onAddItem={addTableItem} />
        <SetYourOwnTable
          tableCart={tableCart}
          onAddItem={addTableItem}
          onUpdateQty={updateTableQty}
        />
        <FromTheKitchen />
        <DiningAtFoodie />
        <MenuBook3D onAddItem={addTableItem} />
        <BookATable />
        <CocktailReel />
        <KineticSpecials />
      </main>
      <Footer />
    </div>
  );
}