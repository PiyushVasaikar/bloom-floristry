import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BOUQUETS, BouquetSpec } from './data/bouquets';
import { Navbar } from './components/Navbar';
import { HeroBloom } from './components/HeroBloom';
import { SixFlowersSection } from './components/SixFlowersSection';
import { MoodCollectionSection } from './components/MoodCollectionSection';
import { BagDrawer, BloomCartItem } from './components/BagDrawer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bagOpen, setBagOpen] = useState(false);
  const [cart, setCart] = useState<BloomCartItem[]>([]);
  const [activeSection, setActiveSection] = useState<'hero' | 'six' | 'collection'>('hero');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const six = document.getElementById('six-flowers');
      const col = document.getElementById('collection');
      if (col && col.getBoundingClientRect().top <= 70) setActiveSection('collection');
      else if (six && six.getBoundingClientRect().top <= 70) setActiveSection('six');
      else setActiveSection('hero');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (target: string) => {
    if (lenisRef.current) lenisRef.current.scrollTo(target, { duration: 1.1 });
    else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  const addBouquet = (bouquet: BouquetSpec, sizeLabel: string, unitPrice: number) => {
    const key = `${bouquet.id}-${sizeLabel}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.cartId === key);
      if (existing) {
        return prev.map((c) => (c.cartId === key ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { cartId: key, bouquet, sizeLabel, unitPrice, quantity: 1 }];
    });
  };

  const bagCount = cart.reduce((a, b) => a + b.quantity, 0);

  return (
    <div className="relative min-h-screen w-full">
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onNavigate={scrollTo}
        isLightTheme={BOUQUETS[activeIndex].theme.isLight}
        activeSection={activeSection}
      />

      <main>
        <HeroBloom
          activeIndex={activeIndex}
          onSelectIndex={setActiveIndex}
          onDiscoverCollection={() => scrollTo('#collection')}
        />

        <SixFlowersSection
          onSelectBouquet={(idx) => {
            setActiveIndex(idx);
            scrollTo('#hero');
          }}
        />

        <MoodCollectionSection
          onSelectBouquet={(idx) => {
            setActiveIndex(idx);
            scrollTo('#hero');
          }}
          onAddToBag={addBouquet}
          onScrollTop={() => scrollTo('#hero')}
        />
      </main>

      <BagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={cart}
        onUpdateQty={(id, delta) =>
          setCart((p) =>
            p
              .map((c) => (c.cartId === id ? { ...c, quantity: c.quantity + delta } : c))
              .filter((c) => c.quantity > 0)
          )
        }
        onRemove={(id) => setCart((p) => p.filter((c) => c.cartId !== id))}
        onClear={() => setCart([])}
      />
    </div>
  );
}

export default App;
