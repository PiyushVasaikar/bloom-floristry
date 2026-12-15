import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onNavigate: (target: string) => void;
  isLightTheme: boolean;
  activeSection: 'hero' | 'six' | 'collection';
}

export const Navbar: React.FC<NavbarProps> = ({
  bagCount,
  onOpenBag,
  onNavigate,
  isLightTheme,
  activeSection,
}) => {
  const useDarkInk =
    activeSection === 'six' ||
    activeSection === 'collection' ||
    (activeSection === 'hero' && isLightTheme);

  const barBg =
    activeSection === 'hero'
      ? 'bg-transparent'
      : 'bg-[#FBF8F4]/85 backdrop-blur-md border-b border-[#1D1418]/8';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${barBg} ${
        useDarkInk ? 'text-[#1D1418]' : 'text-white'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-12 md:py-5">
        <button
          onClick={() => onNavigate('#hero')}
          className="group flex items-center gap-2 focus:outline-none cursor-pointer"
        >
          <span className="font-serif-editorial italic text-2xl sm:text-[28px] font-semibold tracking-tight leading-none">
            bloom.
          </span>
        </button>

        <nav className="flex items-center gap-6 sm:gap-9 text-[10px] sm:text-[10.5px] font-semibold tracking-[0.22em] uppercase">
          <button
            onClick={() => onNavigate('#hero')}
            className="opacity-75 transition-opacity hover:opacity-100 cursor-pointer"
          >
            CURATED
          </button>
          <button
            onClick={() => onNavigate('#six-flowers')}
            className="opacity-75 transition-opacity hover:opacity-100 cursor-pointer"
          >
            OUR STORY
          </button>
          <button
            onClick={() => onNavigate('#collection')}
            className="opacity-75 transition-opacity hover:opacity-100 cursor-pointer"
          >
            BOUQUETS
          </button>
          <button
            onClick={onOpenBag}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-all cursor-pointer border ${
              useDarkInk
                ? 'border-[#1D1418]/20 bg-[#1D1418]/6 hover:bg-[#1D1418]/12'
                : 'border-white/25 bg-white/10 hover:bg-white/20'
            }`}
          >
            <ShoppingBag className="h-3 w-3" />
            <span>BAG ({bagCount})</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
