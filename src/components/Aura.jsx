import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AuraleeSection = () => {
  const containerRef = useRef(null);
  const ghostTextRef = useRef(null);
  const heroImageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. ADVANCED HERO REVEAL
      const tl = gsap.timeline();
      tl.from(".hero-title span", {
        y: "110%",
        skewY: 7,
        rotation: 5,
        opacity: 0,
        stagger: 0.05,
        duration: 1.5,
        ease: "expo.out"
      })
      .from(".ui-element", {
        opacity: 0,
        y: -20,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out"
      }, "-=1");

      // 2. BG IMAGE ZOOM ON SCROLL
      gsap.to(".bg-image", {
        scale: 1.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // 3. HORIZONTAL GHOST TEXT SCRUB
      // Moves the "ABOUT" text left to right as you scroll the about section
      gsap.to(ghostTextRef.current, {
        xPercent: 50, // Moves significantly horizontally
        scrollTrigger: {
          trigger: ".about-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1 // Higher number = smoother/laggy feel
        }
      });

      // 4. FLOATING IMAGE PARALLAX
      // The smaller image moves faster than the scroll to feel "loose"
      gsap.to(".floating-card", {
        y: -150,
        rotate: 5,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          scrub: 1.5
        }
      });

      // 5. ABOUT TEXT "WORDS" REVEAL
      // Animate the paragraph words popping up
      gsap.from(".reveal-text", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 70%",
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-[#111] text-white overflow-hidden font-sans">
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-end">
        {/* Background Image Wrapper */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2000" 
            className="bg-image w-full h-full object-cover grayscale brightness-50"
            alt="Collection"
          />
        </div>

        {/* Top UI Elements */}
        <div className="absolute top-10 w-full px-10 flex justify-between items-start z-20">
          <div className="ui-element uppercase tracking-[0.3em] text-[10px] font-bold border-l border-white pl-4">
            [ SS2025 ] <br /> COLLECTION
          </div>
          <div className="ui-element text-[10px] uppercase leading-tight max-w-[200px] opacity-60">
            Auralée explores the purity <br /> 
            of Japanese textiles.
          </div>
          <div className="ui-element text-3xl">✳︎</div>
        </div>

        {/* Large Brand Text with Clip-Path container */}
        <div className="relative z-10 px-4 mb-[-3vw]">
          <h1 className="hero-title flex justify-center text-[20vw] font-black leading-none tracking-tighter text-[#d4f06d] uppercase">
            {"AURALEE".split("").map((char, i) => (
              <span key={i} className="inline-block overflow-hidden">{char}</span>
            ))}
          </h1>
        </div>

        {/* Floating Card Image */}
        <div className="floating-card absolute right-[12%] bottom-[10%] w-[22vw] z-20 shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
          <div className="relative overflow-hidden group">
            
            {/* Corner UI */}
            <div className="absolute top-2 left-2 text-white text-xl mix-blend-difference">✳︎</div>
          </div>
          <div className="absolute top-1/2 -right-12 vertical-text text-[9px] tracking-[0.5em] rotate-90 origin-left opacity-50 uppercase whitespace-nowrap">
            Fabric Development / JP
          </div>
        </div>
      </section>

      {/* About Section with Horizontal Scrub */}
      <section className="about-section bg-[#111] py-60 px-6 relative flex flex-col items-center justify-center min-h-screen">
        
        {/* Massive Background Ghost Text - Animates on X axis */}
        <div ref={ghostTextRef} className="absolute inset-0 flex items-center justify-center opacity-5 whitespace-nowrap pointer-events-none">
          <span className="text-[50vw] font-black uppercase tracking-tighter -ml-[50%]">
            ABOUT — CRAFT — ABOUT — CRAFT
          </span>
        </div>

        <div className="reveal-text max-w-5xl text-center relative z-10">
          <div className="mb-16 text-5xl inline-block animate-spin-slow">✳︎</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase leading-[1.1] tracking-tight">
            Built on an unwavering <br />
            <span className="italic font-serif text-[#d4f06d] lowercase px-4">commitment</span> <br />
            to textile integrity and <br />
            quiet sophistication.
          </h2>
          
          <div className="mt-20 flex flex-col items-center gap-6">
            <div className="h-20 w-[1px] bg-gradient-to-b from-transparent to-white"></div>
            <p className="text-[10px] tracking-[0.4em] uppercase opacity-40">Scroll to Explore</p>
          </div>
        </div>
      </section>

      {/* Footer Branding Scrubber */}
      <footer className="py-10 border-t border-white/10 flex justify-between px-10 text-[10px] tracking-widest uppercase opacity-50">
          <span>© 2025 Auralée Japan</span>
          <div className="flex gap-10">
            <span>Instagram</span>
            <span>Archive</span>
            <span>Stockists</span>
          </div>
      </footer>
    </div>
  );
};

export default AuraleeSection;