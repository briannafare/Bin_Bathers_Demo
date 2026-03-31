import { motion, useScroll, useTransform } from 'motion/react';
import React, { useRef, useState } from 'react';
import { Phone, CheckCircle2, Box, Wind, ShieldCheck, ArrowLeftRight, Activity, ChevronRight, Sparkles, Droplets, MapPin, Leaf, Zap, Calendar, Frown } from 'lucide-react';

const smoothFade = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

const AirflowLine = () => {
  const { scrollYProgress } = useScroll();

  return (
    <div className="fixed left-2 md:left-12 top-0 bottom-0 w-12 md:w-24 pointer-events-none z-40">
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="w-full h-full opacity-10">
        <path 
          d="M 50 0 C 10 100, 90 200, 50 300 C 10 400, 90 500, 50 600 C 10 700, 90 800, 50 900 C 10 1000, 50 1000, 50 1000" 
          fill="none" 
          stroke="#0F172A" 
          strokeWidth="1" 
        />
      </svg>
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="w-full h-full absolute top-0 left-0">
        <defs>
          <linearGradient id="airflow-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="50%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#22C55E" />
          </linearGradient>
        </defs>
        <motion.path 
          d="M 50 0 C 10 100, 90 200, 50 300 C 10 400, 90 500, 50 600 C 10 700, 90 800, 50 900 C 10 1000, 50 1000, 50 1000" 
          fill="none" 
          stroke="url(#airflow-gradient)" 
          strokeWidth="4"
          strokeLinecap="round"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-16 pb-12 md:pt-32 md:pb-32 z-10 overflow-hidden sm:rounded-l-[40px] md:rounded-l-[64px]">
      <div className="absolute inset-0 z-0">
        <video 
          className="w-full h-full object-cover"
          autoPlay 
          loop 
          muted 
          playsInline
        >
          <source src="https://raw.githubusercontent.com/briannafare/bin-bathers-site/main/public/images/Hero%20Video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-navy/60" />
      </div>
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <motion.div 
            initial={smoothFade.initial}
            animate={smoothFade.animate}
            transition={{ ...smoothFade.transition, delay: 0 }}
            className="mb-6"
          >
            <span className="font-serif italic text-xl text-gray-200">Elevating the standard of clean.</span>
          </motion.div>
          <motion.h1 
            initial={smoothFade.initial}
            animate={smoothFade.animate}
            transition={{ ...smoothFade.transition, delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold text-white tracking-[-0.03em] leading-[1.05] mb-8 font-display"
          >
            Clean Bins.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric to-mint">Pristine Homes.</span>
          </motion.h1>
          <motion.p 
            initial={smoothFade.initial}
            animate={smoothFade.animate}
            transition={{ ...smoothFade.transition, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 mb-12 font-medium max-w-lg leading-relaxed"
          >
            Experience the luxury of a truly clean home exterior. Our high-end sanitization service removes 99.9% of bacteria, leaving behind nothing but freshness.
          </motion.p>
          <motion.div
            initial={smoothFade.initial}
            animate={smoothFade.animate}
            transition={{ ...smoothFade.transition, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="sms:4035555555" className="px-8 py-4 text-base btn-white editorial-button">
              <Phone className="mr-2 w-5 h-5" />
              Text to Book
            </a>
            <div className="px-8 py-4 text-base bg-white/10 text-white hover:bg-white/20 backdrop-blur-md editorial-button cursor-pointer border border-white/20">
              Explore Plans
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    { bins: 1, price: 30, popular: false },
    { bins: 2, price: 55, popular: true },
    { bins: 3, price: 75, popular: false },
  ];

  return (
    <section className="py-16 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative bg-mint/30 rounded-[32px] md:rounded-[48px] my-8 md:my-12">
      <div className="mb-12 md:mb-20 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-extrabold text-navy tracking-[-0.03em] mb-6 font-display">Simple, Transparent Pricing</h2>
        <p className="text-xl text-gray-600 font-serif italic">Select the tier that fits your household's needs.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.bins}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
            className={`editorial-card p-10 flex flex-col relative ${plan.popular ? 'active z-10 md:-translate-y-4' : ''}`}
            style={{ backgroundColor: plan.popular ? 'rgba(14, 165, 233, 0.15)' : 'white' }}
          >
            {plan.popular && (
              <div className="absolute top-6 right-6 bg-mint text-electric font-sans text-xs font-bold px-4 py-1.5 rounded-full tracking-wider uppercase">
                Most Popular
              </div>
            )}
            <h3 className="text-2xl font-extrabold mb-2 font-display tracking-[-0.03em] text-navy">{plan.bins} Bin{plan.bins > 1 ? 's' : ''}</h3>
            <p className="font-serif italic text-gray-500 mb-8">Monthly Refresh</p>
            
            <div className="text-6xl font-sans font-bold mb-10 text-navy flex items-start tracking-[-0.02em]">
              <span className="text-3xl mt-2 text-gray-400 mr-1">$</span>{plan.price}
            </div>
            
            {plan.bins === 2 ? (
              <ul className="mb-10 space-y-3 text-base font-medium text-gray-600">
                <li className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 mr-4 text-electric shrink-0" strokeWidth={2} /> 
                  <span>High-pressure thermal wash</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 mr-4 text-electric shrink-0" strokeWidth={2} /> 
                  <span>Eco-friendly sanitization</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 mr-4 text-electric shrink-0" strokeWidth={2} /> 
                  <span>Signature odor neutralizer</span>
                </li>
              </ul>
            ) : (
              <div className="mb-10 flex-1 flex items-center justify-center gap-2">
                {Array.from({ length: plan.bins }).map((_, idx) => (
                  <div key={idx} className="w-16 h-16 text-electric">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18" />
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                      <line x1="10" x2="10" y1="11" y2="17" />
                      <line x1="14" x2="14" y1="11" y2="17" />
                    </svg>
                  </div>
                ))}
              </div>
            )}

            <button className={`mt-auto w-full py-4 text-sm editorial-button ${plan.popular ? 'btn-electric' : 'btn-white'}`}>
              Select Plan
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const TrashBinIcon = () => {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const y = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  
  return (
  <motion.svg style={{ rotate, y }} viewBox="0 0 64 64" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    {/* Base geometric shapes */}
    {/* Wheels */}
    <circle cx="20" cy="56" r="4" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
    <circle cx="44" cy="56" r="4" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
    
    {/* Bin Body */}
    <path d="M16 20h32l-3 32H19L16 20z" fill="#fff" stroke="#0F172A" strokeWidth="2" />
    
    {/* Vertical Ridges (Geometric) */}
    <line x1="24" y1="26" x2="25.5" y2="46" stroke="#0F172A" strokeWidth="2" />
    <line x1="32" y1="26" x2="32" y2="46" stroke="#0F172A" strokeWidth="2" />
    <line x1="40" y1="26" x2="38.5" y2="46" stroke="#0F172A" strokeWidth="2" />
    
    {/* Handle */}
    <path d="M12 20v-4c0-2.2 1.8-4 4-4h4" stroke="#0F172A" strokeWidth="2" />
    
    {/* Lid (Animated) */}
    <motion.g 
      variants={{ 
        initial: { rotate: 0 },
        animate: { rotate: -45 } 
      }} 
      style={{ transformOrigin: "12px 20px" }}
      transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.5 }}
    >
      {/* Lid Main */}
      <path d="M10 20l4-6h36l4 6H10z" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
      {/* Lid Top Handle */}
      <path d="M28 14v-4h8v4" fill="#fff" stroke="#0F172A" strokeWidth="2" />
    </motion.g>
  </motion.svg>
  );
};

const PressureWandIcon = () => {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  const y = useTransform(scrollYProgress, [0, 1], [5, -5]);
  
  return (
  <motion.svg style={{ rotate, y }} viewBox="0 0 64 64" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <g transform="rotate(-20 32 32)">
      {/* Hose connection */}
      <path d="M6 38v4h6v-4H6z" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
      <path d="M4 42h10v2H4z" fill="#fff" stroke="#0F172A" strokeWidth="2" />
      
      {/* Handle / Grip */}
      <rect x="8" y="28" width="8" height="10" rx="1" fill="#fff" stroke="#0F172A" strokeWidth="2" />
      <path d="M16 30h4v6h-4z" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
      
      {/* Trigger Guard */}
      <path d="M16 36c4 0 8-2 8-6v-2" stroke="#0F172A" strokeWidth="2" fill="none" />
      {/* Trigger */}
      <path d="M16 30l4 2v2" stroke="#0F172A" strokeWidth="2" fill="none" />
      
      {/* Main Body/Valve */}
      <rect x="12" y="24" width="12" height="6" rx="1" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
      
      {/* Lance / Barrel */}
      <line x1="24" y1="27" x2="52" y2="27" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
      
      {/* Nozzle */}
      <path d="M52 25h4l2 2-2 2h-4v-4z" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
      
      {/* Water Droplets (Blue) */}
      <motion.g variants={{ initial: { opacity: 0 }, animate: { opacity: 1 } }}>
        <motion.circle cx="58" cy="27" r="1.5" fill="#0EA5E9" stroke="none" variants={{ animate: { x: [0, 8], y: [0, -5], opacity: [1, 0], scale: [1, 0.5] } }} transition={{ repeat: Infinity, duration: 0.5 }} />
        <motion.circle cx="58" cy="27" r="2" fill="#0EA5E9" stroke="none" variants={{ animate: { x: [0, 10], opacity: [1, 0], scale: [1, 0.5] } }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.15 }} />
        <motion.circle cx="58" cy="27" r="1.5" fill="#0EA5E9" stroke="none" variants={{ animate: { x: [0, 8], y: [0, 5], opacity: [1, 0], scale: [1, 0.5] } }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.3 }} />
      </motion.g>
    </g>
  </motion.svg>
  );
};

const SanitizedIcon = () => {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const y = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  
  return (
  <motion.svg style={{ rotate, y }} viewBox="0 0 64 64" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    {/* Shield Outline */}
    <path d="M32 8L12 16v16c0 14 9 26 20 30 11-4 20-16 20-30V16L32 8z" fill="#fff" stroke="#0F172A" strokeWidth="2" />
    
    {/* Inner Shield Geometric Detail */}
    <path d="M32 14L18 20v12c0 10 7 19 14 22 7-3 14-12 14-22V20L32 14z" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
    
    {/* Checkmark */}
    <path d="M24 32l6 6 12-12" stroke="#fff" strokeWidth="4" />
    
    {/* Sparkles (Animated) */}
    <motion.g 
      variants={{ 
        initial: { opacity: 0, scale: 0.5 }, 
        animate: { opacity: 1, scale: 1 } 
      }} 
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      {/* Top Right Sparkle */}
      <motion.path 
        d="M50 10l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" 
        fill="#22C55E"
        stroke="#0F172A"
        strokeWidth="2"
        variants={{ animate: { scale: [1, 1.2, 1], rotate: [0, 45, 90] } }} 
        transition={{ repeat: Infinity, duration: 2 }} 
      />
      {/* Bottom Left Sparkle */}
      <motion.path 
        d="M10 44l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" 
        fill="#22C55E"
        stroke="#0F172A"
        strokeWidth="2"
        variants={{ animate: { scale: [1, 1.3, 1], rotate: [0, -45, -90] } }} 
        transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }} 
      />
      {/* Top Left Small Sparkle */}
      <motion.circle cx="14" cy="12" r="2" fill="#22C55E" stroke="#0F172A" strokeWidth="2" variants={{ animate: { scale: [0, 1.5, 0], opacity: [0, 1, 0] } }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} />
    </motion.g>
  </motion.svg>
  );
};

const HowItWorks = () => {
  const steps = [
    { num: 1, title: "Leave Bins Out", desc: "Leave your bins curbside following your standard collection schedule.", Icon: TrashBinIcon },
    { num: 2, title: "We Clean & Sanitize", desc: "Our concierge team arrives to perform a deep thermal sanitization.", Icon: PressureWandIcon },
    { num: 3, title: "Enjoy the Freshness", desc: "Return home to bins that look, feel, and smell impeccably clean.", Icon: SanitizedIcon },
  ];

  return (
    <section className="py-16 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <div className="mb-12 md:mb-20 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold text-navy tracking-[-0.03em] mb-6 font-display">The Process</h2>
        <p className="text-xl text-gray-600 font-serif italic">Effortless hygiene for the modern home.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-10 pt-4">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={{
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 } }
            }}
            className="editorial-card p-10 relative group cursor-pointer overflow-hidden"
          >
            {/* Oversized transparent number */}
            <div className="absolute -top-6 -right-4 text-[180px] font-extrabold text-gray-100 opacity-40 pointer-events-none leading-none font-display z-0 select-none">
              {step.num}
            </div>

            <motion.div 
              className="w-32 h-32 mx-auto bg-transparent flex items-center justify-center mb-8 text-electric relative z-10"
            >
              <div className="w-32 h-32">
                <step.Icon />
              </div>
            </motion.div>
            <h3 className="text-2xl font-extrabold text-navy mb-4 font-display tracking-[-0.03em] text-center relative z-10">{step.title}</h3>
            <p className="text-gray-600 text-base leading-relaxed text-center relative z-10">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Proof = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const pos = Math.max(0, Math.min(100, ((x - rect.left) / rect.width) * 100));
    setSliderPos(pos);
  };

  return (
    <section className="py-16 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative">
      <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="text-center md:text-left relative z-50">
          <h2 className="text-4xl md:text-6xl font-extrabold text-navy tracking-[-0.03em] mb-6 font-display">Visual Verification</h2>
          <p className="text-xl text-gray-600 font-serif italic mb-10">
            Witness the transformation.
          </p>
          <p className="text-lg text-gray-600 mb-10 max-w-md mx-auto md:mx-0 leading-relaxed">
            Our proprietary thermal wash system eliminates 99.9% of biological contaminants, restoring your assets to their original, pristine condition.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-electric/10 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-electric" />
            </div>
            <span className="font-sans font-bold text-navy">Certified 99.9% Bacteria Free</span>
          </div>
        </div>

        <div className="relative z-50">
          <div 
            ref={containerRef}
            className="editorial-card aspect-square relative cursor-ew-resize select-none"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
          >
            {/* After Image (Clean) - Bottom layer */}
            <div className="absolute inset-0 bg-mint flex items-center justify-center">
              <img src="https://github.com/briannafare/bin-bathers-site/blob/e48815b7f30fc6c009d08b1cb16d28c9d79695fd/public/images/After%20Clean%20Bin.jpg?raw=true" alt="Post-Sanitization" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute z-10 right-8 bottom-8 text-right">
                <Sparkles className="w-12 h-12 text-electric mb-3 ml-auto stroke-[1.5]" />
              </div>
            </div>

            {/* Before Image (Dirty) - Top layer clipped */}
            <div 
              className="absolute inset-0 bg-gray-100 flex items-center justify-center overflow-hidden border-r border-gray-300"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img src="https://github.com/briannafare/bin-bathers-site/blob/e48815b7f30fc6c009d08b1cb16d28c9d79695fd/public/images/Before%20Dirty%20Bin.jpg?raw=true" alt="Pre-Sanitization" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute z-10 left-8 bottom-8 text-left">
                <Frown className="w-12 h-12 text-white mb-3 stroke-[1.5]" />
              </div>
            </div>

            {/* Slider Handle - Scanning Line */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-electric scan-line cursor-ew-resize z-30"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center">
                <ArrowLeftRight className="w-5 h-5 text-electric" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BrandIcon = () => {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  const y = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  return (
    <motion.svg style={{ rotate, y }} viewBox="0 0 64 64" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      {/* Handle */}
      <rect x="17" y="36" width="8" height="16" rx="4" fill="#fff" />
      
      {/* Back cap */}
      <rect x="7" y="22" width="6" height="16" rx="3" fill="#fff" />
      
      {/* Main cone */}
      <path d="M13 24 L35 14 V46 L13 36 Z" fill="#22C55E" />
      
      {/* Front rim */}
      <rect x="35" y="12" width="6" height="36" rx="3" fill="#fff" />
      
      {/* Inner dome */}
      <path d="M41 24 C45 24 45 36 41 36" fill="#fff" />
      
      {/* Sound waves */}
      <motion.g
        variants={{
          initial: { opacity: 0.3, x: -2 },
          animate: { opacity: 1, x: 2 }
        }}
        initial="initial"
        animate="animate"
        transition={{ repeat: Infinity, duration: 0.8, repeatType: "reverse" }}
      >
        <line x1="49" y1="20" x2="53" y2="16" />
        <line x1="51" y1="30" x2="57" y2="30" />
        <line x1="49" y1="40" x2="53" y2="44" />
      </motion.g>
    </motion.svg>
  );
};

const MarketingIcon = () => {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [5, -5]);
  const y = useTransform(scrollYProgress, [0, 1], [5, -5]);
  return (
    <motion.svg style={{ rotate, y }} viewBox="0 0 64 64" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      {/* Screen */}
      <rect x="10" y="14" width="44" height="34" rx="4" fill="#fff" />
      <circle cx="42" cy="19" r="1.5" fill="#0F172A" stroke="none" />
      <circle cx="47" cy="19" r="1.5" fill="#0F172A" stroke="none" />
      <circle cx="52" cy="19" r="1.5" fill="#0F172A" stroke="none" />
      <line x1="10" y1="24" x2="16" y2="24" />
      <circle cx="20" cy="24" r="1.5" fill="#0F172A" stroke="none" />
      <line x1="24" y1="24" x2="54" y2="24" />
      
      {/* Globe */}
      <circle cx="32" cy="36" r="10" fill="#22C55E" />
      <ellipse cx="32" cy="36" rx="5" ry="10" />
      <line x1="22" y1="36" x2="42" y2="36" />
      
      {/* Click Ripple */}
      <motion.circle
        cx="38" cy="42" r="6"
        fill="none"
        stroke="#22C55E"
        strokeWidth="2"
        variants={{
          initial: { scale: 0, opacity: 1 },
          animate: { scale: 2, opacity: 0 }
        }}
        initial="initial"
        animate="animate"
        transition={{ repeat: Infinity, duration: 1, repeatDelay: 1, ease: "easeOut", delay: 1 }}
        style={{ originX: "38px", originY: "42px" }}
      />

      {/* Mouse Cursor */}
      <motion.g
        variants={{
          initial: { x: 5, y: 5 },
          animate: { x: 0, y: 0 }
        }}
        initial="initial"
        animate="animate"
        transition={{ repeat: Infinity, duration: 1, repeatType: "reverse", ease: "easeInOut" }}
      >
        <path d="M38 42 L38 56 L42 52 L46 58 L48 57 L44 51 L50 51 Z" fill="#fff" />
      </motion.g>
    </motion.svg>
  );
};

const TrainingIcon = () => {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const y = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  return (
    <motion.svg style={{ rotate, y }} viewBox="0 0 64 64" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      {/* Person */}
      <circle cx="20" cy="26" r="7" fill="#22C55E" />
      <path d="M10 50 C10 38 16 36 20 36 H46 C48 36 48 42 46 42 H24 V50 Z" fill="#fff" />
      
      {/* Gears */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
        style={{ originX: "38px", originY: "20px" }}
      >
        <circle cx="38" cy="20" r="11" fill="none" stroke="#0F172A" strokeWidth="4" strokeDasharray="4.32 4.32" />
        <circle cx="38" cy="20" r="9" fill="#fff" stroke="#0F172A" strokeWidth="2" />
        <circle cx="38" cy="20" r="3" fill="none" stroke="#0F172A" strokeWidth="2" />
      </motion.g>

      <motion.g
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
        style={{ originX: "52px", originY: "32px" }}
      >
        <circle cx="52" cy="32" r="8" fill="none" stroke="#0F172A" strokeWidth="4" strokeDasharray="4.19 4.19" />
        <circle cx="52" cy="32" r="6" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
        <circle cx="52" cy="32" r="2" fill="none" stroke="#0F172A" strokeWidth="2" />
      </motion.g>
    </motion.svg>
  );
};

const Recruitment = () => {
  return (
    <section className="py-12 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 relative bg-gray-50 rounded-[32px] my-8 md:my-12 border border-gray-100 shadow-sm">
      <div className="text-center max-w-4xl mx-auto mb-12 md:mb-20">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-navy font-display tracking-[-0.03em]">
          Run Your Own Business <br/>This Summer
        </h2>
        <div className="flex items-center justify-center gap-4 mb-4 md:mb-8">
          <p className="text-lg md:text-xl text-navy font-sans font-medium uppercase tracking-widest">
            Limited Territories Available
          </p>
        </div>
        <p className="text-base md:text-2xl mb-6 md:mb-10 text-gray-600 leading-relaxed font-serif italic">
          No experience required — full training provided
        </p>
      </div>

      {/* Image and Pay Structure Section */}
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-16 md:mb-24">
        <div className="relative">
          <div className="absolute inset-0 bg-electric rounded-[32px] transform translate-x-4 translate-y-4"></div>
          <img 
            src="https://github.com/briannafare/bin-bathers-site/blob/main/public/images/College%20Students.jpg?raw=true" 
            alt="Bin Bathers Operators" 
            className="relative z-10 rounded-[32px] w-full h-[400px] md:h-[500px] object-cover border-4 border-white shadow-xl"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="text-center md:text-left">
          <h3 className="text-3xl md:text-4xl font-extrabold text-navy mb-6 font-display">Be Your Own Boss</h3>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Join our network of independent operators and build a highly profitable summer business. We provide everything you need to succeed, from equipment to marketing.
          </p>
          
          <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-navy shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] mb-8">
            <div className="grid grid-cols-3 divide-x divide-gray-200 border-b border-gray-200 pb-4 mb-4">
              <div className="text-center px-2">
                <div className="text-sm md:text-base font-bold text-navy mb-1">10 Homes</div>
                <div className="text-2xl md:text-3xl font-extrabold text-forest">$420</div>
              </div>
              <div className="text-center px-2">
                <div className="text-sm md:text-base font-bold text-navy mb-1">15 Homes</div>
                <div className="text-2xl md:text-3xl font-extrabold text-forest">$630</div>
              </div>
              <div className="text-center px-2">
                <div className="text-sm md:text-base font-bold text-navy mb-1">20 Homes</div>
                <div className="text-2xl md:text-3xl font-extrabold text-forest">$840</div>
              </div>
            </div>
            <div className="text-center text-gray-700 font-medium">
              Top performers earn <span className="font-bold text-navy">$25K–50K+</span>
            </div>
          </div>
        </div>
      </div>

      {/* What You Get Section */}
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-extrabold text-center text-navy mb-12 md:mb-16 font-display tracking-[-0.03em]">What You Get</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-8">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center flex-1">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center mb-6 relative shadow-sm border border-gray-100">
              <div className="w-20 h-20 md:w-24 md:h-24">
                <BrandIcon />
              </div>
            </div>
            <p className="text-lg md:text-xl font-bold text-navy"><span className="text-electric mr-2">1.</span>Bin Bathers brand</p>
          </div>
          
          {/* Arrow */}
          <ChevronRight className="hidden md:block w-8 h-8 text-gray-300" />
          
          {/* Step 2 */}
          <div className="flex flex-col items-center text-center flex-1">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center mb-6 relative shadow-sm border border-gray-100">
              <div className="w-20 h-20 md:w-24 md:h-24">
                <MarketingIcon />
              </div>
            </div>
            <p className="text-lg md:text-xl font-bold text-navy"><span className="text-electric mr-2">2.</span>Website & marketing</p>
          </div>

          {/* Arrow */}
          <ChevronRight className="hidden md:block w-8 h-8 text-gray-300" />

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center flex-1">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center mb-6 relative shadow-sm border border-gray-100">
              <div className="w-20 h-20 md:w-24 md:h-24">
                <TrainingIcon />
              </div>
            </div>
            <p className="text-lg md:text-xl font-bold text-navy"><span className="text-electric mr-2">3.</span>Training & scripts</p>
          </div>
        </div>
        <div className="mt-12 md:mt-16 flex justify-center">
          <button className="editorial-button btn-electric px-8 py-4 text-lg w-full md:w-auto">
            Apply Now
          </button>
        </div>
      </div>
    </section>
  );
};

const ServingCalgary = () => {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 mt-6 md:mt-12 mb-10 md:mb-20">
      {/* Scent Trail SVG Animation behind everything */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full absolute top-0 left-0">
          <motion.path 
            d="M 50 0 C 90 20, 10 50, 50 80 C 90 100, 10 100, 50 100" 
            fill="none" 
            stroke="#22C55E" 
            strokeWidth="0.5"
            strokeDasharray="2 2"
            strokeLinecap="round"
            className="opacity-40"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col">
        {/* Layer 1: Top (Skyline) */}
        <div className="relative w-full h-64 md:h-80 rounded-[32px] overflow-hidden flex items-center justify-center shadow-lg">
          <img 
            src="https://github.com/briannafare/bin-bathers-site/blob/e48815b7f30fc6c009d08b1cb16d28c9d79695fd/public/images/Calgary%20Skyline.jpg?raw=true" 
            alt="Calgary Skyline" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-navy/60 mix-blend-multiply" />
          <h2 className="relative z-10 text-4xl md:text-6xl font-extrabold text-white tracking-[-0.03em] font-display">
            Serving Calgary
          </h2>
        </div>

        {/* Layer 2: The Overlap (Trust Bar) */}
        <div className="w-full max-w-5xl mx-auto bg-white rounded-[24px] p-6 md:p-8 shadow-xl relative z-20 -mt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="flex flex-col items-center text-center pt-4 md:pt-0">
              <div className="w-12 h-12 rounded-full bg-electric/10 flex items-center justify-center mb-3">
                <MapPin className="w-6 h-6 text-electric" strokeWidth={2} />
              </div>
              <span className="font-sans font-bold text-navy">Locally Owned</span>
            </div>
            <div className="flex flex-col items-center text-center pt-4 md:pt-0">
              <div className="w-12 h-12 rounded-full bg-electric/10 flex items-center justify-center mb-3">
                <Leaf className="w-6 h-6 text-electric" strokeWidth={2} />
              </div>
              <span className="font-sans font-bold text-navy">Eco-Friendly Cleaning</span>
            </div>
            <div className="flex flex-col items-center text-center pt-4 md:pt-0">
              <div className="w-12 h-12 rounded-full bg-electric/10 flex items-center justify-center mb-3">
                <Zap className="w-6 h-6 text-electric" strokeWidth={2} />
              </div>
              <span className="font-sans font-bold text-navy">Fast & Reliable</span>
            </div>
          </div>
        </div>

        {/* Layer 3: The Closer */}
        <div className="relative w-full rounded-[32px] overflow-hidden mt-8 p-12 md:p-20 text-center shadow-lg bg-navy">
          <div className="absolute inset-0 z-0">
            <img src="https://github.com/briannafare/bin-bathers-site/blob/main/public/images/CTA%20Background%20Texture.jpg?raw=true" alt="Texture" className="w-full h-full object-cover opacity-40 mix-blend-overlay" referrerPolicy="no-referrer" />
          </div>
          <div className="relative z-10">
            <h2 
              className="text-4xl md:text-6xl font-extrabold tracking-[-0.03em] mb-6 font-display text-white/90"
            >
              Ready for Clean Bins?
            </h2>
            <p className="text-xl text-gray-300 font-sans mb-12 max-w-2xl mx-auto">
              We're in your neighborhood this week. <span className="text-electric font-bold">Book now to secure your spot.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xl mx-auto justify-center">
              <a href="sms:4035555555" className="editorial-button btn-electric px-8 py-4 text-base w-full sm:w-auto">
                <Phone className="mr-2 w-5 h-5" />
                Text Us Now
              </a>
              <button className="editorial-button btn-white px-8 py-4 text-base w-full sm:w-auto">
                <Calendar className="mr-2 w-5 h-5" />
                Book Your Spot
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-hidden font-sans selection:bg-electric selection:text-navy relative">
      <AirflowLine />
      
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-50 bg-white border-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="https://github.com/briannafare/bin-bathers-site/blob/main/public/images/Bin%20Bathers%20Logo%20Transparent.png?raw=true" alt="Bin Bathers Logo" className="h-10 md:h-16 w-auto" referrerPolicy="no-referrer" />
          </div>
          <div className="flex items-center gap-4 md:gap-8">
            <span className="hidden sm:flex items-center font-sans text-xs font-bold text-gray-400 tracking-widest uppercase">
              <div className="w-2 h-2 bg-electric rounded-full mr-2" />
              Calgary Metro
            </span>
            <a href="sms:4035555555" className="hidden sm:flex items-center font-sans text-sm font-bold text-navy hover:text-electric transition-colors">
              403-555-5555
            </a>
            <a href="sms:4035555555" className="px-6 py-3 md:px-6 md:py-2.5 text-sm md:text-sm btn-electric editorial-button">
              Book Now
            </a>
          </div>
        </div>
      </header>

      <main className="pt-20 pb-24 sm:pb-32 pl-0 sm:pl-24">
        <Hero />
        <Pricing />
        <HowItWorks />
        <Proof />
        <Recruitment />
        <ServingCalgary />
      </main>

      <footer className="bg-white py-8 md:py-16 pb-24 sm:pb-32 pl-0 sm:pl-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="https://github.com/briannafare/bin-bathers-site/blob/main/public/images/Bin%20Bathers%20Logo%20Transparent.png?raw=true" alt="Bin Bathers Logo" className="h-14 md:h-16 w-auto" referrerPolicy="no-referrer" />
          </div>
          <p className="text-gray-400 font-sans text-sm">
            © {new Date().getFullYear()} Bin Bathers. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Sticky Bottom CTA for mobile viewports */}
      <div className={`fixed bottom-4 left-0 right-0 px-4 z-50 flex justify-center sm:hidden pointer-events-none transition-all duration-300 ${scrolled ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'}`}>
        <a href="sms:4035555555" className="w-full max-w-md py-4 text-base btn-electric editorial-button shadow-2xl pointer-events-auto">
          <Phone className="mr-2 w-5 h-5" />
          Text to Book
        </a>
      </div>
    </div>
  );
}
