import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Here = () => {
  const mainRef = useRef(null);
  const ringWrapperRef = useRef(null);
  const bgTextRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. MOUSE FOLLOW EFFECT (3D Tilt)
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 40;
        const yPos = (clientY / window.innerHeight - 0.5) * 40;

        gsap.to(ringWrapperRef.current, {
          rotationY: xPos,
          rotationX: -yPos,
          duration: 1.2,
          ease: "power2.out",
        });
      };
      window.addEventListener("mousemove", handleMouseMove);

      // 2. HERO SCRUB ANIMATION (Pinning & Zoom)
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "+=150%", // Extended scroll duration
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });

      heroTl.to(bgTextRef.current, {
        scale: 8,
        opacity: 0,
        filter: "blur(30px)",
        ease: "power2.inOut"
      })
      .to(".jewelry-item", {
        scale: 0.3,
        opacity: 0,
        y: -150,
        ease: "power2.inOut"
      }, 0);

      // 3. GALLERY ITEMS ENTRANCE
      gsap.from(".gallery-item", {
        y: 100,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        scrollTrigger: {
          trigger: ".gallery-section",
          start: "top 70%",
        }
      });

      // 4. SMOOTH IMAGE PARALLAX
      gsap.utils.toArray(".parallax-img").forEach((img) => {
        gsap.to(img, {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: img,
            scrub: true,
          }
        });
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="bg-[#0a0a0a] text-white selection:bg-[#ccff00] selection:text-black">
      
      {/* SECTION 1: HERO PINNED */}
      <section className="hero-section relative h-screen overflow-hidden flex items-center justify-center">
        {/* Architectural Grid Lines */}
        <div className="absolute inset-0 grid grid-cols-6 pointer-events-none opacity-5">
          {[...Array(6)].map((_, i) => <div key={i} className="border-r border-white h-full"></div>)}
        </div>

        {/* Scalable Background Text */}
        <div ref={bgTextRef} className="absolute inset-0 flex items-center justify-center z-0">
          <h1 className="text-[30vw] font-black italic tracking-tighter text-[#d4f06d] leading-none select-none">
            HERE
          </h1>
        </div>

        {/* Jewelry Piece with 3D Interaction */}
        <div ref={ringWrapperRef} className="jewelry-item relative z-10 w-[40vw] max-w-lg transition-transform duration-75 ease-out">
        
        </div>

        {/* UI HUD Elements */}
        <div className="absolute inset-0 p-10 flex flex-col justify-between z-20 pointer-events-none">
          <div className="flex justify-between items-start pointer-events-auto">
            <div className="text-[10px] tracking-[0.4em] font-bold border-l-2 border-[#ccff00] pl-4 uppercase">
              System 01 // <br /> ADORNMENT REFINED
            </div>
            <div className="text-2xl animate-pulse">✳︎</div>
          </div>
          
          <div className="max-w-xs backdrop-blur-xl bg-white/5 p-6 border border-white/10 rounded-sm pointer-events-auto">
            <h2 className="text-2xl font-bold uppercase mb-2">Architectural Core</h2>
            <p className="text-[10px] opacity-40 leading-relaxed uppercase tracking-widest">
              A synthesis of industrial geometry and luxury craftsmanship.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: GALLERY REVEAL */}
      <section className="gallery-section min-h-screen py-32 px-10 bg-white text-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-12 items-end mb-24">
            <div className="col-span-8 gallery-item h-[70vh] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200" 
                className="parallax-img w-full h-[120%] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                alt="Craft"
              />
            </div>
            <div className="col-span-4 gallery-item pb-10">
              <h3 className="text-5xl font-black uppercase leading-[0.9] tracking-tighter mb-6">
                Uncompromising <br /> Materials
              </h3>
              <p className="text-sm text-zinc-400 uppercase tracking-widest leading-loose">
                01. Solid Grade Titanium <br />
                02. Lab-Grown Diamonds <br />
                03. Hand-Polished Finish
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER: THE LOGO SCRUB */}
      <footer className="h-[60vh] flex items-center justify-center bg-black overflow-hidden relative">
        <h2 className="text-[20vw] font-black uppercase text-white/5 whitespace-nowrap tracking-tighter">
          MATSUDA • HERE • MATSUDA • HERE
        </h2>
      </footer>
    </div>
  );
};

export default Here;