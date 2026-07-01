'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { Check, MapPin, Shield, Star, Award, ChevronDown, Sparkles } from 'lucide-react';

const TOTAL_FRAMES = 160;
const NAV_HEIGHT = 80; // matches Header scrolled h-[80px]

export default function ScrollytellingSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [phase, setPhase] = useState<'above' | 'pinned' | 'below'>('above');

  // Canvas area = full width, height below navbar
  const canvasH = () =>
    typeof window !== 'undefined' ? window.innerHeight - NAV_HEIGHT : 624;

  // Draw a frame — "contain" scaling so butcher never overflows or gets cropped
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(frameIndex)));
    const img = imagesRef.current[idx];
    if (!img || !img.complete || !img.naturalWidth) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // "contain" — whole image visible, padded sides
    const scale = Math.min(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }, []);

  // Resize canvas
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = canvasH();
    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  // Preload frames
  useEffect(() => {
    // Optimization: skip preloading 160 frames on mobile, as we display a static hero
    if (window.innerWidth < 768) {
      setIsLoaded(true);
      return;
    }

    let loaded = 0;
    const imgs: HTMLImageElement[] = [];
    imagesRef.current = imgs;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
      imgs.push(img);
      img.onload = () => {
        loaded++;
        setLoadingProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
        if (loaded === TOTAL_FRAMES) {
          setIsLoaded(true);
          drawFrame(0);
        }
      };
      img.onerror = () => { loaded++; if (loaded === TOTAL_FRAMES) setIsLoaded(true); };
    }
  }, [drawFrame]);

  // Canvas resize listener
  useEffect(() => {
    if (!isLoaded) return;
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [isLoaded, resizeCanvas]);

  // Smooth lerp animation loop
  useEffect(() => {
    if (!isLoaded) return;
    const loop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.1) {
        currentFrameRef.current += diff * 0.1;
        drawFrame(currentFrameRef.current);
      }
      animFrameRef.current = requestAnimationFrame(loop);
    };
    animFrameRef.current = requestAnimationFrame(loop);
    return () => { if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current); };
  }, [isLoaded, drawFrame]);

  // Scroll tracker
  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScroll = el.offsetHeight - window.innerHeight;

      // Progress 0→1 across the entire sticky section
      const raw = -rect.top / totalScroll;
      const progress = Math.max(0, Math.min(1, raw));
      setScrollProgress(progress);
      targetFrameRef.current = progress * (TOTAL_FRAMES - 1);

      // Which phase
      if (rect.top > 0) setPhase('above');
      else if (rect.bottom > window.innerHeight) setPhase('pinned');
      else setPhase('below');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Opacity helper: fade in from `enter` to `peakStart`, stay fully visible until `peakEnd`, fade out by `exit`
  const fade = (enter: number, peakStart: number, peakEnd: number, exit: number): number => {
    if (scrollProgress < enter) return 0;
    if (scrollProgress < peakStart) return (scrollProgress - enter) / (peakStart - enter);
    if (scrollProgress <= peakEnd) return 1;
    if (scrollProgress < exit) return 1 - (scrollProgress - peakEnd) / (exit - peakEnd);
    return 0;
  };

  // Dynamic blur calculation based on scroll progress
  const getBlurFilter = (progress: number) => {
    if (progress <= 0.14) {
      // Phase 0/1: Splash screen blur fading to sharp
      // 0.0 -> 20px, 0.14 -> 0px
      const p = progress / 0.14;
      const blur = 20 * (1 - p);
      return `blur(${blur}px)`;
    } else {
      // Once scrolled past the splash, the blur is gone
      return 'none';
    }
  };

  // Canvas & overlay positioning
  const canvasStyle: React.CSSProperties =
    phase === 'pinned'
      ? { position: 'fixed', top: NAV_HEIGHT, left: 0, zIndex: 10 }
      : phase === 'below'
      ? { position: 'absolute', bottom: 0, left: 0, zIndex: 10 }
      : { position: 'absolute', top: NAV_HEIGHT, left: 0, zIndex: 10 };

  const overlayStyle: React.CSSProperties = { ...canvasStyle, zIndex: 20, pointerEvents: 'none' };
  return (
    <div
      ref={containerRef}
      className="relative w-full h-auto md:h-[700vh]"
      style={{ marginTop: 0 }}
      id="scrollytelling-container"
    >
      {/* ─── Mobile Static Hero (Visible only on < 768px) ─── */}
      <div className="block md:hidden relative pt-[90px] pb-16 px-6 bg-brand-surface overflow-hidden">
        <div className="absolute inset-0 bg-brand-primary-90/20 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Elegant circular emblem */}
          <div className="w-20 h-20 rounded-full border-4 border-brand-primary bg-brand-primary shadow-lg flex items-center justify-center mb-6 mt-4">
            <span className="text-white font-serif text-2xl font-bold tracking-wider">TFM</span>
          </div>

          {/* Structured Branding */}
          <h1 className="font-serif font-extrabold text-[#120808] tracking-tight leading-[1.1] mb-2 text-4xl">
            Tarneit Fresh Meats
          </h1>
          <p className="font-serif font-bold text-brand-secondary text-xl mb-4">
            Crafted with Care.
          </p>

          <div className="w-16 h-1 bg-brand-secondary rounded-full mb-4" />

          <p className="text-gray-600 text-sm leading-relaxed mb-6 max-w-[280px]">
            Sourced from pasture-raised Australian farms, prepared daily by master butchers under strict Zabihah Halal certified standards.
          </p>

          {/* Badges */}
          <div className="flex flex-col gap-3 w-full max-w-[280px] mb-8">
            <div className="flex items-center gap-3 bg-white/95 border border-brand-secondary/20 px-4 py-3 rounded-sm shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#2C5F2D] animate-pulse" />
              <span className="text-[#120808] text-[11px] font-bold uppercase tracking-wider">100% Halal Certified</span>
            </div>
            <div className="flex items-center gap-3 bg-white/95 border border-[#D4AF37]/30 px-4 py-3 rounded-sm shadow-sm">
              <Award className="text-[#D4AF37] w-4 h-4" />
              <span className="text-[#120808] text-[11px] font-bold uppercase tracking-wider">Premium Quality</span>
            </div>
          </div>

          {/* Mobile Hero Image */}
          <div className="w-full aspect-[4/3] rounded-md overflow-hidden border border-brand-primary-90 shadow-lg mb-8 relative bg-gray-100">
            <div className="absolute inset-0 bg-brand-neutral/10 pointer-events-none z-10" />
            <img
              src="/frames/ezgif-frame-160.jpg"
              alt="Premium butcher display"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80';
              }}
            />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 w-full max-w-[280px]">
            <Link href="/products" className="w-full py-4 text-xs font-bold uppercase tracking-wider text-white rounded-sm bg-brand-primary shadow-sm active:scale-[0.98] transition-transform flex justify-center items-center">
              Shop Our Products
            </Link>
            <Link href="/contact" className="w-full py-4 text-xs font-bold uppercase tracking-wider text-brand-primary rounded-sm border-2 border-brand-primary active:bg-brand-primary active:text-white transition-colors flex justify-center items-center">
              Visit Our Store
            </Link>
          </div>
        </div>
      </div>

      {/* ─── Pre-loader ─── */}
      {!isLoaded && (
        <div className="fixed inset-0 z-[100] hidden md:flex flex-col items-center justify-center bg-brand-surface">
          <div className="relative w-24 h-24">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
              <circle cx="48" cy="48" r="42" stroke="rgba(216, 27, 96, 0.08)" strokeWidth="2" fill="none" />
              <circle
                cx="48" cy="48" r="42" stroke="var(--color-brand-secondary)" strokeWidth="3" fill="none"
                strokeDasharray="264"
                strokeDashoffset={264 - (264 * loadingProgress) / 100}
                style={{ transition: 'stroke-dashoffset 0.25s ease' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-serif text-brand-secondary font-bold text-lg">TFM</span>
              <span className="text-brand-neutral/60 text-[9px] tracking-widest">{loadingProgress}%</span>
            </div>
          </div>
          <p className="mt-5 font-serif text-brand-neutral/70 text-sm tracking-wide">Loading the experience…</p>
        </div>
      )}

      {/* ─── Canvas ─── */}
      <canvas
        ref={canvasRef}
        className="hidden md:block"
        style={{
          ...canvasStyle,
          width: '100vw',
          height: `calc(100vh - ${NAV_HEIGHT}px)`,
          opacity: isLoaded ? 1 : 0,
          filter: getBlurFilter(scrollProgress),
          transition: 'opacity 0.5s ease',
          background: '#fff',
        }}
      />

      {/* ─── Overlay layer ─── */}
      <div
        className="hidden md:block"
        style={{
          ...overlayStyle,
          width: '100vw',
          height: `calc(100vh - ${NAV_HEIGHT}px)`,
        }}
      >

        {/* ══ Beat 0: Brand Splash (0 → 15%) ══ */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
          style={{ opacity: fade(0, 0, 0.08, 0.15) }}
        >
          {/* Subtle light vignette backdrop scrim */}
          <div className="absolute inset-0 bg-radial-gradient from-white/10 via-white/60 to-white/90 pointer-events-none" />

          <div className="relative z-10 max-w-3xl flex flex-col items-center pointer-events-auto">
            {/* Elegant circular emblem */}
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-brand-primary bg-brand-primary shadow-2xl flex items-center justify-center mb-8 transform hover:rotate-6 transition-transform duration-350">
              <span className="text-white font-serif text-3xl md:text-5xl font-bold tracking-wider">TFM</span>
            </div>

            {/* Structured Branding */}
            <h1 className="font-serif font-extrabold text-[#120808] tracking-tight leading-none mb-3"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
              Tarneit Fresh Meats
            </h1>

            <div className="w-24 h-1 bg-brand-secondary rounded-full mb-4" />

            <p className="text-brand-neutral/80 text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-6">
              Family Food Retailer · Premium Halal Meats
            </p>

            <p className="max-w-lg text-gray-600 text-sm md:text-base leading-relaxed mb-8">
              Sourced from pasture-raised Australian farms, prepared daily by master butchers under strict Zabihah Halal certified standards.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap justify-center gap-3">
              <div className="flex items-center gap-2 bg-white/95 border border-brand-secondary/20 px-4 py-2 rounded-full shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2C5F2D] animate-ping" />
                <span className="text-[#120808] text-[10px] font-bold uppercase tracking-wider">100% Halal Certified</span>
              </div>
              <div className="flex items-center gap-2 bg-white/95 border border-brand-primary/20 px-4 py-2 rounded-full shadow-sm">
                <Shield className="text-brand-primary w-3.5 h-3.5" />
                <span className="text-[#120808] text-[10px] font-bold uppercase tracking-wider">Locally Farm Sourced</span>
              </div>
              <div className="flex items-center gap-2 bg-white/95 border border-[#D4AF37]/30 px-4 py-2 rounded-full shadow-sm">
                <Award className="text-[#D4AF37] w-3.5 h-3.5" />
                <span className="text-[#120808] text-[10px] font-bold uppercase tracking-wider">Master Butcher Quality</span>
              </div>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
            <span className="text-[9px] tracking-widest text-gray-500 uppercase font-bold">Scroll to Enter</span>
            <ChevronDown className="text-brand-secondary w-4 h-4" />
          </div>
        </div>

        {/* ══ Beat 1: Hero (15 → 33%) ══ */}
        <div
          className="absolute inset-0 flex flex-col justify-end pb-14 px-8 md:px-16"
          style={{ opacity: fade(0.15, 0.20, 0.28, 0.33) }}
        >
          {/* Deep white scrim from bottom — full opacity at base */}
          <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-white via-white/90 to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-2xl bg-white/85 backdrop-blur-md rounded-2xl border border-white/40 shadow-2xl p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] pointer-events-auto">
            {/* Halal badge */}
            <div className="inline-flex items-center gap-2 bg-[#2C5F2D]/10 border border-[#2C5F2D]/35 px-3.5 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2C5F2D] animate-ping" />
              <span className="text-[10px] font-bold text-[#2C5F2D] tracking-widest uppercase">100% Halal Certified</span>
            </div>

            <h1 className="font-serif font-bold text-[#120808] leading-[1.05] mb-3"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.75rem)' }}>
              Premium Halal Meats,
              <span className="block text-brand-secondary">Crafted with Care.</span>
            </h1>

            <p className="text-gray-600 font-medium mb-5"
              style={{ fontSize: 'clamp(0.875rem, 1.4vw, 1.05rem)' }}>
              From trusted Australian farms to your family table.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-gray-50 border border-brand-secondary/20 px-3.5 py-2 rounded-sm">
                <Shield className="text-brand-secondary w-4 h-4 flex-shrink-0" />
                <span className="text-[#120808] text-xs font-bold uppercase tracking-wider">Certified Zabihah</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 border border-[#D4AF37]/30 px-3.5 py-2 rounded-sm">
                <Award className="text-[#D4AF37] w-4 h-4 flex-shrink-0" />
                <span className="text-[#120808] text-xs font-bold uppercase tracking-wider">Premium MS 4+</span>
              </div>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
            <span className="text-[9px] tracking-widest text-gray-500 uppercase font-medium">Scroll to explore</span>
            <ChevronDown className="text-brand-secondary w-4 h-4" />
          </div>
        </div>

        {/* ══ Beat 2: Sourcing (33 → 51%) ══ */}
        <div
          className="absolute inset-0 flex items-end pb-12 px-8 md:px-16"
          style={{ opacity: fade(0.33, 0.38, 0.46, 0.51) }}
        >
          <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-white/40 shadow-2xl p-7 max-w-md pointer-events-auto shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            <div className="flex items-center gap-2 text-brand-secondary mb-3">
              <MapPin size={15} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Local Sourcing</span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#120808] leading-snug mb-3">
              Sourced from Trusted Australian Farms.
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              We partner exclusively with local Victorian farmers committed to pasture-raised quality, ethical practices, and full paddock-to-block traceability.
            </p>
            <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-brand-secondary/8 flex items-center justify-center text-brand-secondary border border-brand-secondary/12">
                <Award size={18} />
              </div>
              <div>
                <p className="text-[#120808] font-bold text-sm">100% Australian Sourced</p>
                <p className="text-xs text-gray-500">Traceable — paddock to block</p>
              </div>
            </div>
          </div>
        </div>

        {/* ══ Beat 3: Quality (51 → 69%) ══ */}
        <div
          className="absolute inset-0 flex items-end justify-end pb-12 px-8 md:px-16"
          style={{ opacity: fade(0.51, 0.56, 0.64, 0.69) }}
        >
          <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-white/40 shadow-2xl p-7 max-w-md pointer-events-auto shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            <div className="flex items-center gap-2 text-[#D4AF37] mb-3">
              <Sparkles size={15} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Quality Standards</span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#120808] leading-snug mb-4">
              Quality You Can See. Taste You Can Trust.
            </h2>
            <ul className="space-y-2.5 mb-5">
              {[
                'Premium marbling — superior tenderness and flavour',
                'Cold-chain temperature control throughout',
                'Hand-trimmed by 30+ year veteran butchers',
                'Cut fresh daily to your exact specifications',
              ].map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 text-gray-600 text-sm">
                  <div className="w-4 h-4 rounded-full bg-brand-secondary/10 flex items-center justify-center border border-brand-secondary/20 flex-shrink-0 mt-0.5">
                    <Check size={9} strokeWidth={3} className="text-brand-secondary" />
                  </div>
                  {pt}
                </li>
              ))}
            </ul>
            <div className="bg-gray-50 border border-[#D4AF37]/25 rounded-sm p-3.5 flex gap-4">
              {[['Grade', 'Premium Aussie'], ['Aged', '21-Day Wet'], ['Score', 'MS 4+']].map(([label, val], i) => (
                <div key={i} className={i > 0 ? 'border-l border-gray-200 pl-4' : ''}>
                  <p className="text-[8px] tracking-wider text-gray-400 uppercase font-bold">{label}</p>
                  <p className={`font-bold text-sm mt-0.5 ${i === 2 ? 'text-brand-secondary' : 'text-[#120808]'}`}>{val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══ Beat 4: Halal (69 → 87%) ══ */}
        <div
          className="absolute inset-0 flex items-end justify-center pb-12 px-6"
          style={{ opacity: fade(0.69, 0.74, 0.82, 0.87) }}
        >
          <div className="bg-white/85 backdrop-blur-md rounded-2xl border-2 border-[#2C5F2D]/20 shadow-2xl p-7 max-w-xl w-full pointer-events-auto text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] bg-[#2C5F2D]/8 mx-auto flex items-center justify-center mb-4">
              <span className="text-[#D4AF37] font-serif font-bold text-lg">حلال</span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#120808] leading-snug mb-3">
              100% Halal Certified,{' '}
              <span className="text-[#2C5F2D]">Prepared with Respect.</span>
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-5">
              All meats prepared under strict Zabihah guidelines — cleanliness, humane practice, and spiritual assurance in every cut.
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-gray-100 pt-4">
              {['Zabihah Hand-Cut', 'Isolated Facility', 'Full Traceability'].map((l, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs text-gray-600">
                  <Check size={12} className="text-[#2C5F2D]" />{l}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══ Beat 5: Butchery (87 → 96%) ══ */}
        <div
          className="absolute inset-0 flex items-end pb-12 px-8 md:px-16"
          style={{ opacity: fade(0.87, 0.92, 0.96, 0.99) }}
        >
          <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-white/40 shadow-2xl p-7 max-w-md pointer-events-auto shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#120808] leading-snug mb-3">
              Butchered by Hand,<br />Cut to Perfection.
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Our master butchers bring decades of expertise — custom portioning, specialty roasts, or expert advice, carved with professional care.
            </p>
            <div className="space-y-3 mb-5">
              {[
                { icon: Star, color: "var(--color-brand-secondary)", label: 'Custom cuts and trimming — free on request' },
                { icon: Star, color: '#D4AF37', label: 'Vacuum-sealed for ultimate freshness' },
              ].map(({ icon: Icon, color, label }, i) => (
                <div key={i} className="flex items-center gap-3 text-gray-700 text-sm">
                  <div className="w-7 h-7 rounded-sm bg-gray-50 border border-gray-100 flex items-center justify-center flex-shrink-0" style={{ color }}>
                    <Icon size={13} />
                  </div>
                  {label}
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center font-bold text-gray-700 text-xs border border-[#D4AF37]/40">M.A</div>
              <div>
                <p className="text-gray-800 text-sm font-semibold">Mohammed Ali</p>
                <p className="text-xs text-[#D4AF37]">Head Butcher · 25+ Years</p>
              </div>
            </div>
          </div>
        </div>

        {/* ══ Beat 6: Final CTA (96 → 100%) ══ */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-end pb-12 px-6"
          style={{ opacity: fade(0.96, 0.99, 1.0, 1.1) }}
        >
          <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-white/40 shadow-2xl p-8 max-w-xl w-full text-center pointer-events-auto shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#120808] leading-tight mb-2">
              Fresh. Halal. Exceptional.
            </h2>
            <p className="text-brand-secondary text-sm font-bold uppercase tracking-widest mb-6">
              Every Single Day.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-5">
              <Link href="/products" className="px-7 py-3 text-sm font-bold uppercase tracking-wider text-white rounded-sm bg-brand-primary hover:bg-brand-primary-60 shadow transition-all duration-200 cursor-pointer">
                Shop Our Products
              </Link>
              <Link href="/contact" className="px-7 py-3 text-sm font-bold uppercase tracking-wider text-brand-primary rounded-sm border-2 border-brand-primary hover:bg-brand-primary hover:text-white transition-all duration-200 cursor-pointer">
                Visit Our Store
              </Link>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Mon–Fri 8am–7pm · Sat 8am–6pm · Sun 9am–5pm
              <br /><span className="text-gray-600 font-semibold">123 Tarneit Road, Tarneit VIC 3029</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


