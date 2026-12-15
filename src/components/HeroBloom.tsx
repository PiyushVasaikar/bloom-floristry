import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { ArrowLeft, ArrowRight, Play, Pause } from 'lucide-react';
import { BOUQUETS } from '../data/bouquets';

gsap.registerPlugin(Draggable);

interface HeroBloomProps {
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onDiscoverCollection: () => void;
}

const PETAL_SCATTER_SLOTS = [
  { x: -375, y: -225, size: 74, rotate: -28, depth: 1.5, blur: 0.8, floatY: 18, dur: 4.1 },
  { x: -255, y: -150, size: 54, rotate: 22, depth: 1.2, blur: 0, floatY: 14, dur: 3.5 },
  { x: 265, y: -205, size: 68, rotate: 46, depth: 1.4, blur: 0, floatY: 16, dur: 3.9 },
  { x: 385, y: -105, size: 82, rotate: -48, depth: 1.7, blur: 1.2, floatY: 20, dur: 4.3 },
  { x: -325, y: 125, size: 78, rotate: 112, depth: 1.6, blur: 1.0, floatY: 17, dur: 4.0 },
  { x: -230, y: 215, size: 52, rotate: -15, depth: 1.1, blur: 0, floatY: 12, dur: 3.4 },
  { x: 265, y: 155, size: 64, rotate: -70, depth: 1.35, blur: 0, floatY: 15, dur: 3.7 },
  { x: 375, y: 225, size: 86, rotate: 34, depth: 1.8, blur: 1.2, floatY: 22, dur: 4.4 },
  { x: 185, y: -255, size: 46, rotate: 82, depth: 0.9, blur: 0, floatY: 13, dur: 3.6 },
  { x: -220, y: -245, size: 58, rotate: -65, depth: 1.3, blur: 0.5, floatY: 15, dur: 3.8 },
  { x: -395, y: 15, size: 84, rotate: 24, depth: 1.75, blur: 1.2, floatY: 19, dur: 4.2 },
  { x: 215, y: 245, size: 56, rotate: 145, depth: 1.25, blur: 0, floatY: 14, dur: 3.5 },
  { x: 340, y: 25, size: 58, rotate: -115, depth: 1.35, blur: 0, floatY: 16, dur: 3.9 },
  { x: -295, y: 255, size: 72, rotate: 52, depth: 1.6, blur: 1.0, floatY: 18, dur: 4.1 },
];

export const HeroBloom: React.FC<HeroBloomProps> = ({
  activeIndex,
  onSelectIndex,
  onDiscoverCollection,
}) => {
  const bouquet = BOUQUETS[activeIndex];
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragProxyRef = useRef<HTMLDivElement>(null);
  const incomingBgRef = useRef<HTMLDivElement>(null);
  const bloomPulseRef = useRef<HTMLDivElement>(null);
  const activeBouquetRef = useRef<HTMLDivElement>(null);
  const outgoingBouquetRef = useRef<HTMLDivElement>(null);
  const activePetalsRef = useRef<HTMLDivElement>(null);
  const outgoingPetalsRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const prevIndexRef = useRef(activeIndex);

  useEffect(() => {
    if (!autoPlay) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => {
      if (!isTransitioning) triggerSwitch(activeIndex + 1, false);
    }, 4300);
    return () => window.clearInterval(t);
  }, [autoPlay, activeIndex, isTransitioning]);

  const triggerSwitch = (targetIdx: number, isUser = true) => {
    const normalized = (targetIdx + BOUQUETS.length) % BOUQUETS.length;
    if (normalized === activeIndex || isTransitioning) return;
    if (isUser) setAutoPlay(false);

    let dir: 1 | -1 = normalized > activeIndex ? 1 : -1;
    if (activeIndex === BOUQUETS.length - 1 && normalized === 0) dir = 1;
    if (activeIndex === 0 && normalized === BOUQUETS.length - 1) dir = -1;

    setDirection(dir);
    setOutgoingIndex(activeIndex);
    setIsTransitioning(true);
    onSelectIndex(normalized);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') triggerSwitch(activeIndex + 1);
      if (e.key === 'ArrowLeft') triggerSwitch(activeIndex - 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, isTransitioning]);

  useEffect(() => {
    if (!sectionRef.current || !dragProxyRef.current) return;
    let startX = 0;

    const draggable = Draggable.create(dragProxyRef.current, {
      type: 'x',
      trigger: sectionRef.current,
      allowNativeTouchScrolling: true,
      dragClickables: false,
      onPress() {
        startX = this.x;
      },
      onDrag() {
        if (isTransitioning) return;
        const dx = this.x - startX;
        if (activeBouquetRef.current) {
          gsap.set(activeBouquetRef.current, { x: dx * 0.45, rotation: dx * 0.025 });
        }
        if (activePetalsRef.current) {
          gsap.set(activePetalsRef.current, { x: dx * 0.7 });
        }
      },
      onRelease() {
        const dx = this.x - startX;
        gsap.set(dragProxyRef.current, { x: 0 });
        if (Math.abs(dx) > 60 && !isTransitioning) {
          triggerSwitch(dx < 0 ? activeIndex + 1 : activeIndex - 1);
        } else {
          if (activeBouquetRef.current) {
            gsap.to(activeBouquetRef.current, { x: 0, rotation: 0, duration: 0.5, ease: 'elastic.out(1, 0.6)' });
          }
          if (activePetalsRef.current) {
            gsap.to(activePetalsRef.current, { x: 0, duration: 0.5, ease: 'power3.out' });
          }
        }
      },
    });

    return () => draggable.forEach((d) => d.kill());
  }, [activeIndex, isTransitioning]);

  useLayoutEffect(() => {
    if (prevIndexRef.current === activeIndex) return;
    prevIndexRef.current = activeIndex;

    const dir = direction;
    const ctx = gsap.context(() => {
      if (incomingBgRef.current) {
        gsap.fromTo(
          incomingBgRef.current,
          { opacity: 0, scale: 1.05 },
          { opacity: 1, scale: 1, duration: 0.95, ease: 'power2.out' }
        );
      }

      if (bloomPulseRef.current) {
        gsap.fromTo(
          bloomPulseRef.current,
          { scale: 0.5, opacity: 0 },
          { scale: 1.35, opacity: 0.55, duration: 0.45, yoyo: true, repeat: 1, ease: 'sine.inOut' }
        );
      }

      if (outgoingBouquetRef.current) {
        gsap.to(outgoingBouquetRef.current, {
          x: -dir * 340,
          scale: 1.14,
          rotation: -dir * 9,
          opacity: 0,
          duration: 0.44,
          ease: 'power2.in',
        });
      }

      if (outgoingPetalsRef.current) {
        outgoingPetalsRef.current.querySelectorAll('.petal-item').forEach((el, i) => {
          const sx = Number((el as HTMLElement).dataset.sx || 0);
          const sy = Number((el as HTMLElement).dataset.sy || 0);
          gsap.to(el, {
            x: sx * 1.6 - dir * 320,
            y: sy * 1.3 - 65,
            rotation: (i % 2 === 0 ? 1 : -1) * 140,
            opacity: 0,
            duration: 0.56,
            ease: 'power2.out',
          });
        });
      }

      if (activeBouquetRef.current) {
        gsap.set(activeBouquetRef.current, { x: 0, rotation: 0 });
        gsap.fromTo(
          activeBouquetRef.current,
          { x: dir * 240, y: 24, scale: 0.8, rotation: dir * 6, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.88,
            delay: 0.24,
            ease: 'power3.out',
            onComplete: () => {
              setOutgoingIndex(null);
              setIsTransitioning(false);
            },
          }
        );
      }

      if (activePetalsRef.current) {
        gsap.set(activePetalsRef.current, { x: 0 });
        activePetalsRef.current.querySelectorAll('.petal-item').forEach((el, idx) => {
          const sx = Number((el as HTMLElement).dataset.sx || 0);
          const sy = Number((el as HTMLElement).dataset.sy || 0);
          gsap.fromTo(
            el,
            { x: sx * 0.8 + dir * 160, y: sy * 0.7 - 70, opacity: 0, scale: 0.4, rotation: dir * 45 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 1.0,
              delay: 0.12 + idx * 0.04,
              ease: 'power3.out',
            }
          );
        });
      }

      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current.querySelectorAll('.bloom-stagger'),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.68, stagger: 0.06, delay: 0.15, ease: 'power3.out' }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex, direction]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.bouquet-float', {
        y: -11,
        rotation: 1.1,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.utils.toArray<HTMLElement>('.petal-float').forEach((node) => {
        const amp = Number(node.dataset.floaty || 14);
        const dur = Number(node.dataset.floatdur || 3.8);
        gsap.to(node, {
          y: -amp,
          x: 10,
          rotation: '+=14',
          duration: dur,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    const handleMouse = (e: MouseEvent) => {
      if (!sectionRef.current || isTransitioning) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to('.bouquet-parallax', { x: nx * 16, y: ny * 12, duration: 0.8, ease: 'power2.out' });
      gsap.utils.toArray<HTMLElement>('.petal-parallax').forEach((el) => {
        const d = Number(el.dataset.depth || 1.3);
        gsap.to(el, { x: nx * 38 * d, y: ny * 28 * d, duration: 0.9, ease: 'power2.out' });
      });
    };

    const el = sectionRef.current;
    el?.addEventListener('mousemove', handleMouse);
    return () => {
      el?.removeEventListener('mousemove', handleMouse);
      ctx.revert();
    };
  }, [activeIndex, isTransitioning]);

  const outgoingBouquet = outgoingIndex !== null ? BOUQUETS[outgoingIndex] : null;
  const isLight = bouquet.theme.isLight;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-8 transition-colors duration-700 ${
        isLight ? 'text-[#1D1418]' : 'text-white'
      }`}
    >
      {outgoingBouquet && (
        <div
          className="absolute inset-0 z-0"
          style={{ background: outgoingBouquet.theme.bgGradient }}
        />
      )}

      <div
        ref={incomingBgRef}
        className="absolute inset-0 z-0"
        style={{ background: bouquet.theme.bgGradient }}
      />

      <div
        className="pointer-events-none absolute right-[18%] top-[48%] z-[1] h-[580px] w-[580px] -translate-y-1/2 rounded-full blur-[120px] transition-colors duration-700"
        style={{ background: bouquet.theme.radialGlow }}
      />

      <div
        ref={bloomPulseRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[20%] top-[48%] z-[2] h-[460px] w-[460px] -translate-y-1/2 rounded-full opacity-0 blur-[70px]"
        style={{ background: bouquet.theme.radialGlow }}
      />

      {/* Asymmetric Split matching Flower_Bloom_video.mp4 */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-6 px-6 md:px-14 lg:grid-cols-[0.88fr_1.22fr]">
        {/* LEFT COPY */}
        <div ref={copyRef} className="order-2 lg:order-1 flex flex-col items-start">
          <div className="bloom-stagger flex items-center gap-3 mb-5">
            <span className="h-[1px] w-7 bg-current opacity-40" />
            <span className="text-[10px] font-semibold tracking-[0.28em] uppercase opacity-75">
              {bouquet.eyebrow}
            </span>
          </div>

          <h1 className="bloom-stagger max-w-[295px] font-serif-editorial text-4xl sm:text-5xl xl:text-[54px] font-normal tracking-[0.03em] leading-[1.02] uppercase">
            {bouquet.headlineTop}
          </h1>
          <div className="bloom-stagger font-serif-editorial italic text-6xl sm:text-7xl xl:text-[92px] font-semibold leading-[0.86] tracking-[-0.02em] mb-6">
            {bouquet.headlineEmphasis}
          </div>

          <p className="bloom-stagger max-w-[330px] text-[14px] leading-[1.65] opacity-75 mb-7">
            {bouquet.subtitle}
          </p>

          <button
            onClick={onDiscoverCollection}
            className="bloom-stagger group inline-flex items-center gap-3 border-b border-current/45 pb-2 text-[10.5px] font-bold tracking-[0.24em] uppercase transition-all hover:border-current cursor-pointer"
          >
            <span>DISCOVER THE COLLECTION</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </div>

        {/* RIGHT BOUQUET STAGE + 9 DEPTH-BLURRED FLOATING PETALS */}
        <div
          ref={stageRef}
          className="order-1 lg:order-2 relative flex h-[430px] sm:h-[520px] lg:h-[620px] w-full items-center justify-center cursor-grab active:cursor-grabbing select-none"
        >
          <div ref={dragProxyRef} className="pointer-events-none absolute inset-0" />

          {outgoingBouquet && (
            <>
              <div
                ref={outgoingPetalsRef}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                {PETAL_SCATTER_SLOTS.map((slot, i) => (
                  <div
                    key={`out-${outgoingBouquet.id}-${i}`}
                    className="petal-item absolute"
                    data-sx={slot.x}
                    data-sy={slot.y}
                    style={{
                      left: '50%',
                      top: '50%',
                      marginLeft: `${slot.x - slot.size / 2}px`,
                      marginTop: `${slot.y - slot.size / 2}px`,
                      width: `${slot.size}px`,
                      filter: slot.blur ? `blur(${slot.blur}px)` : undefined,
                    }}
                  >
                    <img
                      src={outgoingBouquet.petalImage}
                      alt=""
                      draggable={false}
                      style={{ transform: `rotate(${slot.rotate}deg)` }}
                      className="h-auto w-full object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.22)]"
                    />
                  </div>
                ))}
              </div>
              <div
                ref={outgoingBouquetRef}
                className="pointer-events-none absolute z-10 flex items-center justify-center"
              >
                <img
                  src={outgoingBouquet.bouquetImage}
                  alt={outgoingBouquet.name}
                  draggable={false}
                  className="h-[400px] sm:h-[500px] lg:h-[600px] w-auto object-contain drop-shadow-[0_32px_52px_rgba(0,0,0,0.34)]"
                />
              </div>
            </>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[4] flex items-center justify-center overflow-visible"
          >
            <svg viewBox="0 0 800 700" className="h-[112%] w-[112%] opacity-65 mix-blend-screen">
              <defs>
                <linearGradient id={`silk-${bouquet.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={bouquet.theme.dotColor} stopOpacity="0.0" />
                  <stop offset="35%" stopColor={bouquet.theme.dotColor} stopOpacity="0.55" />
                  <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.42" />
                  <stop offset="100%" stopColor={bouquet.theme.dotColor} stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M 40,560 C 165,430 220,565 375,495 C 530,425 585,205 745,120"
                fill="none"
                stroke={`url(#silk-${bouquet.id})`}
                strokeWidth="34"
                strokeLinecap="round"
              />
              <path
                d="M 85,155 C 215,110 265,245 430,205 C 585,165 610,365 730,455"
                fill="none"
                stroke={`url(#silk-${bouquet.id})`}
                strokeWidth="22"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
          </div>

          <div
            ref={activePetalsRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {PETAL_SCATTER_SLOTS.map((slot, i) => (
              <div
                key={`act-${bouquet.id}-${i}`}
                className="petal-item absolute"
                data-sx={slot.x}
                data-sy={slot.y}
                style={{
                  left: '50%',
                  top: '50%',
                  marginLeft: `${slot.x - slot.size / 2}px`,
                  marginTop: `${slot.y - slot.size / 2}px`,
                  width: `${slot.size}px`,
                  zIndex: slot.blur > 1 ? 25 : 18,
                  filter: slot.blur ? `blur(${slot.blur}px)` : undefined,
                }}
              >
                <div className="petal-parallax" data-depth={slot.depth}>
                  <div
                    className="petal-float"
                    data-floaty={slot.floatY}
                    data-floatdur={slot.dur}
                    style={{ transform: `rotate(${slot.rotate}deg)` }}
                  >
                    <img
                      src={bouquet.petalImage}
                      alt=""
                      draggable={false}
                      style={{ transform: i % 2 === 1 ? 'scaleX(-1)' : undefined }}
                      className="h-auto w-full object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.22)]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            ref={activeBouquetRef}
            className="pointer-events-none relative z-10 flex items-center justify-center"
          >
            <div className="bouquet-parallax">
              <div className="bouquet-float">
                <img
                  src={bouquet.bouquetImage}
                  alt={bouquet.name}
                  draggable={false}
                  className="h-[430px] sm:h-[540px] lg:h-[min(75vh,650px)] w-auto object-contain drop-shadow-[0_36px_58px_rgba(0,0,0,0.36)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 md:px-14 pt-2">
        <div className="flex items-center gap-5">
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] opacity-75">
            {bouquet.index} / 06
          </span>
          <div className="flex items-center gap-2.5">
            {BOUQUETS.map((b, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={b.id}
                  onClick={() => triggerSwitch(idx)}
                  aria-label={`View ${b.name}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-8' : 'w-2.5 opacity-45 hover:opacity-80'
                  }`}
                  style={{
                    backgroundColor: active
                      ? b.theme.dotColor
                      : isLight
                        ? '#1D1418'
                        : '#FFFFFF',
                  }}
                />
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setAutoPlay((v) => !v)}
            aria-label={autoPlay ? 'Pause floral reel' : 'Play floral reel'}
            className={`mr-2 hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[9px] font-bold tracking-[0.2em] uppercase cursor-pointer transition-colors ${
              isLight ? 'border-[#1D1418]/20 hover:bg-[#1D1418]/10' : 'border-white/25 hover:bg-white/10'
            }`}
          >
            {autoPlay ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
            <span>{autoPlay ? 'REEL ON' : 'REEL PAUSED'}</span>
          </button>
          <button
            onClick={() => triggerSwitch(activeIndex - 1)}
            aria-label="Previous bouquet"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all cursor-pointer ${
              isLight
                ? 'border-[#1D1418]/20 hover:bg-[#1D1418] hover:text-white'
                : 'border-white/25 hover:bg-white hover:text-[#1D1418]'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => triggerSwitch(activeIndex + 1)}
            aria-label="Next bouquet"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all cursor-pointer ${
              isLight
                ? 'border-[#1D1418]/20 hover:bg-[#1D1418] hover:text-white'
                : 'border-white/25 hover:bg-white hover:text-[#1D1418]'
            }`}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
