import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BOUQUETS } from '../data/bouquets';

gsap.registerPlugin(ScrollTrigger);

interface SixFlowersSectionProps {
  onSelectBouquet: (index: number) => void;
}

export const SixFlowersSection: React.FC<SixFlowersSectionProps> = ({
  onSelectBouquet,
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.six-headline', {
        y: 42,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.six-fan-item', {
        y: 45,
        scale: 0.93,
        duration: 0.8,
        stagger: 0.06,
        ease: 'back.out(1.2)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });

      gsap.to('.six-petal', {
        y: -16,
        rotation: '+=16',
        duration: 3.8,
        stagger: { each: 0.25, from: 'random' },
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 2-plane pyramid fan matching bloom_07_7.8s.png:
  // Sunflowers (left) -> Peonies (front-left) -> Lavender (tall center-back) -> Roses (front-center) -> Lilies (right) -> Tulips (far-right)
  const fanLayout = [
    { idx: 2, rot: -8, z: 'z-10', offset: 'translate-y-4 sm:-mr-14 md:-mr-18', h: 'h-[260px] sm:h-[330px] md:h-[380px]' },
    { idx: 1, rot: -4, z: 'z-30', offset: 'translate-y-8 sm:-mr-20 md:-mr-24', h: 'h-[250px] sm:h-[310px] md:h-[355px]' },
    { idx: 3, rot: -1, z: 'z-15', offset: '-translate-y-12 sm:-mx-16 md:-mx-20', h: 'h-[295px] sm:h-[375px] md:h-[440px]' },
    { idx: 0, rot: 2, z: 'z-40', offset: 'translate-y-6 sm:-mx-12 md:-mx-16', h: 'h-[275px] sm:h-[345px] md:h-[405px]' },
    { idx: 4, rot: 4, z: 'z-20', offset: 'translate-y-5 sm:-ml-20 md:-ml-24', h: 'h-[260px] sm:h-[325px] md:h-[375px]' },
    { idx: 5, rot: 8, z: 'z-10', offset: 'translate-y-7 sm:-ml-14 md:-ml-16', h: 'h-[255px] sm:h-[315px] md:h-[365px]' },
  ];

  const confettiPetals = [
    { idx: 0, left: '6%', top: '12%', size: 42, rot: -28 },
    { idx: 2, left: '16%', top: '8%', size: 38, rot: 35 },
    { idx: 5, left: '25%', top: '26%', size: 44, rot: -18 },
    { idx: 3, left: '36%', top: '14%', size: 48, rot: 22 },
    { idx: 1, left: '46%', top: '22%', size: 42, rot: -35 },
    { idx: 0, left: '56%', top: '10%', size: 44, rot: 40 },
    { idx: 4, left: '68%', top: '18%', size: 40, rot: -22 },
    { idx: 2, left: '78%', top: '12%', size: 46, rot: 28 },
    { idx: 0, left: '89%', top: '26%', size: 48, rot: -45 },
    { idx: 1, left: '11%', top: '48%', size: 44, rot: 18 },
    { idx: 0, left: '32%', top: '62%', size: 36, rot: 65 },
    { idx: 1, left: '44%', top: '76%', size: 40, rot: -24 },
    { idx: 0, left: '62%', top: '64%', size: 38, rot: 32 },
    { idx: 5, left: '74%', top: '52%', size: 42, rot: -15 },
    { idx: 3, left: '91%', top: '58%', size: 44, rot: 26 },
    { idx: 2, left: '5%', top: '72%', size: 46, rot: 44 },
  ];

  return (
    <section
      id="six-flowers"
      ref={sectionRef}
      className="relative w-full bg-[#FBF8F4] text-[#1D1418] pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden"
    >
      {/* Floating multi-color confetti petals matching Frame 00:06-00:07 */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
        {confettiPetals.map((p, k) => (
          <img
            key={k}
            src={BOUQUETS[p.idx].petalImage}
            alt=""
            className="six-petal hidden sm:block absolute h-auto object-contain opacity-85 drop-shadow-[0_10px_14px_rgba(30,15,20,0.14)]"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              transform: `rotate(${p.rot}deg)`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-[1440px] px-4 md:px-10 text-center">
        <span className="six-headline block font-mono-tech text-[10px] font-bold tracking-[0.3em] uppercase text-[#1D1418]/45 mb-3">
          LET YOUR FEELINGS BLOOM
        </span>
        <h2 className="six-headline relative z-0 font-serif-editorial text-5xl sm:text-7xl md:text-[88px] font-normal leading-[0.92] tracking-[-0.02em] uppercase text-[#2A1D22]">
          SIX FLOWERS.
        </h2>
        <p className="six-headline relative z-0 font-serif-editorial italic text-4xl sm:text-6xl md:text-[74px] font-normal text-[#7B7E58] leading-[1.0] mb-0">
          Infinite feelings.
        </p>

        {/* Clustered 2-Plane 6-Bouquet Garden matching Frame 00:07-00:08 */}
        <div className="six-fan-row relative z-20 mx-auto mt-2 flex max-w-[1320px] items-end justify-center pt-10 pb-2 overflow-visible">
          {fanLayout.map(({ idx: bouquetIdx, rot, z, offset, h }) => {
            const b = BOUQUETS[bouquetIdx];
            return (
              <button
                key={b.id}
                onClick={() => onSelectBouquet(bouquetIdx)}
                className={`six-fan-item group relative flex-shrink-0 ${z} ${offset} transition-all duration-500 hover:z-50 hover:-translate-y-4 hover:scale-108 cursor-pointer focus:outline-none`}
                style={{ transform: `rotate(${rot}deg)` }}
                title={`${b.name} — Click to view`}
              >
                <img
                  src={b.bouquetImage}
                  alt={b.name}
                  draggable={false}
                  className={`${h} w-auto mx-auto object-contain drop-shadow-[0_14px_18px_rgba(30,15,20,0.13)]`}
                />
                <span className="mt-2 inline-block rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#1D1418] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                  {b.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
