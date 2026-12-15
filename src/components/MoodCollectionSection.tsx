import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Check, Plus, Eye } from 'lucide-react';
import { BOUQUETS, BOUQUET_SIZES, BouquetSpec } from '../data/bouquets';

gsap.registerPlugin(ScrollTrigger);

interface MoodCollectionSectionProps {
  onSelectBouquet: (index: number) => void;
  onAddToBag: (bouquet: BouquetSpec, sizeLabel: string, price: number, note?: string) => void;
  onScrollTop: () => void;
}

export const MoodCollectionSection: React.FC<MoodCollectionSectionProps> = ({
  onSelectBouquet,
  onAddToBag,
  onScrollTop,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bloom-card-item', {
        y: 38,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#collection',
          start: 'top 76%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.petal-rain-item').forEach((node, idx) => {
        gsap.to(node, {
          y: 36 + (idx % 4) * 14,
          x: (idx % 2 === 0 ? 1 : -1) * 18,
          rotation: `+=${(idx % 2 === 0 ? 1 : -1) * 35}`,
          duration: 3.4 + (idx % 5) * 0.45,
          delay: idx * 0.08,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      gsap.fromTo(
        '.bloom-macro-bg',
        { scale: 1.0 },
        {
          scale: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.bloom-macro-bg',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAdd = (b: BouquetSpec) => {
    const sizeId = selectedSizes[b.id] ?? 'signature';
    const size = BOUQUET_SIZES.find((s) => s.id === sizeId) ?? BOUQUET_SIZES[1];
    const finalPrice = Math.round(b.price * size.multiplier);
    onAddToBag(b, `${size.label} (${size.stems})`, finalPrice);
    setAddedId(b.id);
    setTimeout(() => setAddedId(null), 1300);
  };

  return (
    <div ref={sectionRef}>
      {/* Collection Grid */}
      <section id="collection" className="bg-[#FBF8F4] text-[#1D1418] pb-24 px-6 md:px-12">
        <div className="mx-auto max-w-[1380px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t border-[#1D1418]/12 pt-14 mb-12">
            <div>
              <span className="block font-mono-tech text-[10px] font-bold tracking-[0.26em] uppercase text-[#1D1418]/45 mb-2">
                THE ATELIER EDITION
              </span>
              <h3 className="font-serif-editorial text-4xl sm:text-5xl font-medium">
                Curated Arrangements
              </h3>
            </div>
            <p className="max-w-[380px] text-[13px] leading-[1.6] text-[#1D1418]/65">
              Hand-wrapped to order with silk satin ribbon and botanical care mist.
              Choose your stem fullness below.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {BOUQUETS.map((b, idx) => {
              const sizeId = selectedSizes[b.id] ?? 'signature';
              const sizeObj = BOUQUET_SIZES.find((s) => s.id === sizeId) ?? BOUQUET_SIZES[1];
              const price = Math.round(b.price * sizeObj.multiplier);
              const isLight = b.theme.isLight;
              const isAdded = addedId === b.id;

              return (
                <article
                  key={b.id}
                  className={`bloom-card-item group rounded-[26px] p-6 flex flex-col justify-between overflow-hidden transition-transform duration-500 hover:-translate-y-1.5 shadow-[0_18px_48px_rgba(30,15,20,0.09)] ${
                    isLight ? 'text-[#1D1418]' : 'text-white'
                  }`}
                  style={{ background: b.theme.cardBg }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono-tech text-[10.5px] tracking-[0.2em] opacity-70">
                        {b.index}
                      </span>
                      <span className="text-[9.5px] font-bold tracking-[0.22em] uppercase opacity-75">
                        {b.eyebrow}
                      </span>
                    </div>

                    <div className="relative my-2 flex h-[250px] items-center justify-center">
                      <img
                        src={b.petalImage}
                        alt=""
                        draggable={false}
                        className="pointer-events-none absolute left-3 top-3 w-14 opacity-85 transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-12"
                      />
                      <img
                        src={b.bouquetImage}
                        alt={b.name}
                        draggable={false}
                        className="h-[235px] w-auto object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_22px_30px_rgba(0,0,0,0.28)]"
                      />
                    </div>

                    <h4 className="font-serif-editorial text-3xl font-semibold mb-1">
                      {b.name}
                    </h4>
                    <p className="text-[12px] opacity-75 mb-4">{b.stems.join(' · ')}</p>
                  </div>

                  <div>
                    {/* Size selector pills */}
                    <div className="grid grid-cols-3 gap-1.5 mb-4">
                      {BOUQUET_SIZES.map((s) => {
                        const active = s.id === sizeId;
                        return (
                          <button
                            key={s.id}
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [b.id]: s.id }))
                            }
                            className={`rounded-lg py-1.5 text-[10px] font-semibold tracking-wide transition-all cursor-pointer border ${
                              active
                                ? 'border-transparent'
                                : isLight
                                  ? 'border-[#1D1418]/15 bg-white/35 hover:bg-white/60'
                                  : 'border-white/18 bg-white/8 hover:bg-white/16'
                            }`}
                            style={
                              active
                                ? {
                                    backgroundColor: b.theme.accent,
                                    color: b.theme.accentText,
                                  }
                                : undefined
                            }
                          >
                            {s.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-current/15">
                      <span className="font-serif-editorial text-2xl font-bold">
                        ${price}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onSelectBouquet(idx)}
                          className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[10px] font-bold tracking-[0.14em] uppercase cursor-pointer border ${
                            isLight
                              ? 'border-[#1D1418]/20 hover:bg-[#1D1418]/8'
                              : 'border-white/25 hover:bg-white/14'
                          }`}
                        >
                          <Eye className="h-3 w-3" />
                          <span>Preview</span>
                        </button>
                        <button
                          onClick={() => handleAdd(b)}
                          className="flex items-center gap-1 rounded-full px-4 py-2 text-[10px] font-bold tracking-[0.16em] uppercase transition-transform hover:scale-105 cursor-pointer"
                          style={{
                            backgroundColor: b.theme.accent,
                            color: b.theme.accentText,
                          }}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3 w-3" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Petal Rain Finale Section matching Frame 00:08 ("LET YOUR FEELINGS BLOOM") */}
      <section className="relative overflow-hidden bg-[#FBF8F4] text-[#1D1418] pt-24 pb-0 text-center border-t border-[#1D1418]/10">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {BOUQUETS.flatMap((b, bIdx) =>
            [0, 1, 2].map((k) => (
              <img
                key={`rain-${b.id}-${k}`}
                src={b.petalImage}
                alt=""
                draggable={false}
                className="petal-rain-item absolute w-10 sm:w-12 opacity-80"
                style={{
                  left: `${((bIdx * 16 + k * 7 + 4) % 92) + 2}%`,
                  top: `${(k * 24 + bIdx * 11) % 62}%`,
                  transform: `rotate(${(bIdx * 45 + k * 60) % 360}deg)`,
                }}
              />
            ))
          )}
        </div>

        <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-12">
          <h2 className="font-serif-editorial text-5xl sm:text-7xl md:text-[88px] font-medium uppercase leading-[0.94] tracking-[-0.02em] mb-10">
            LET YOUR FEELINGS
            <br />
            <span className="italic text-[#8B1A2B]">bloom.</span>
          </h2>

          <div className="mx-auto flex max-w-[1280px] items-end justify-center -space-x-6 sm:-space-x-10 overflow-hidden pt-2">
            {[BOUQUETS[2], BOUQUETS[1], BOUQUETS[3], BOUQUETS[0], BOUQUETS[4], BOUQUETS[5]].map((b, idx) => (
              <button
                key={`bot-${b.id}`}
                onClick={() => onSelectBouquet(BOUQUETS.indexOf(b))}
                className="group relative flex-shrink-0 w-[135px] sm:w-[195px] md:w-[225px] transition-transform duration-500 hover:-translate-y-3 cursor-pointer"
                style={{ transform: `rotate(${[-5, -2, 0, 2, -2, 5][idx]}deg)` }}
              >
                <img
                  src={b.bouquetImage}
                  alt={b.name}
                  draggable={false}
                  className="h-[195px] sm:h-[260px] md:h-[300px] w-auto mx-auto object-contain"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Full-Bleed Photographic Peony Banner matching Frame 00:20 ("LOVE IN FULL bloom.") */}
      <section
        className="relative overflow-hidden py-32 md:py-44 px-6 text-center text-white"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, #A61C34 0%, #5B0A18 55%, #240308 100%)',
        }}
      >
        <img
          src="./images/macro-peony.jpg"
          alt=""
          className="bloom-macro-bg pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(122,22,42,0.38) 0%, rgba(42,6,14,0.72) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-[780px]">
          <span className="block font-mono-tech text-[10px] tracking-[0.3em] uppercase text-white/60 mb-5">
            CRAFTED BY HAND · DELIVERED WITH GRACE
          </span>
          <h2 className="font-serif-editorial text-5xl sm:text-7xl font-normal uppercase leading-[0.95]">
            LOVE IN FULL
          </h2>
          <div className="font-serif-editorial italic text-6xl sm:text-8xl font-semibold text-[#F9D2DA] leading-[0.88] mb-7">
            bloom.
          </div>
          <p className="mx-auto max-w-[440px] text-[13.5px] leading-[1.7] text-white/75 mb-9">
            Every arrangement is composed fresh each morning from heirloom stems
            and delivered in signature parchment &amp; silk ribbon.
          </p>
          <button
            onClick={onScrollTop}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#F9D2DA] px-7 py-3.5 text-[10.5px] font-bold tracking-[0.22em] uppercase text-[#2B0308] transition-transform hover:scale-105 cursor-pointer"
          >
            <span>BACK TO COLLECTION</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      <footer className="bg-[#160508] text-white/50 border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-4 px-6 py-7 md:px-12 text-[11px]">
          <span className="font-serif-editorial italic text-xl text-white">bloom.</span>
          <span>Same-Day Atelier Floristry · © 2026 bloom.</span>
        </div>
      </footer>
    </div>
  );
};
