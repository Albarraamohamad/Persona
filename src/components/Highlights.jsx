import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CampaignSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);
  const mainImgRef = useRef(null);
  const insetImgRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // One-time entrance animation triggered by scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%", 
          toggleActions: "play none none reverse",
        }
      });

      tl.from(titleRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      })
      .from([mainImgRef.current, insetImgRef.current], {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out"
      }, "-=0.5")
      .from([leftTextRef.current, rightTextRef.current], {
        opacity: 0,
        duration: 0.8,
        stagger: 0.2
      }, "-=0.8");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="bg-white min-h-screen py-24 px-6 md:px-12 flex flex-col items-center justify-center font-sans overflow-hidden relative"
    >
      
      {/* SECTION TITLE */}
      <div ref={titleRef} className="relative z-30 w-full text-center mb-16">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase text-black">
          A Deeper <span className="text-zinc-300">Look</span> <br className="md:hidden" /> Inside The Campaign
        </h2>
      </div>

      {/* GRID COMPOSITION */}
      <div className="grid grid-cols-1 md:grid-cols-12 w-full max-w-7xl items-center gap-12 md:gap-0">
        
        {/* HIGHLIGHTS (Left Side) */}
        <div 
          ref={leftTextRef} 
          className="md:col-start-1 md:col-end-4 flex flex-col items-start md:items-end md:text-right order-2 md:order-1 md:pr-12 md:pb-24"
        >
          <h3 className="text-xs font-black uppercase tracking-widest mb-4">Highlights</h3>
          <p className="text-[10px] lg:text-[11px] text-zinc-500 uppercase leading-relaxed tracking-wider font-medium max-w-[200px]">
            Lineup features a balance of volume and detail, from billowing outerwear and tailored trousers.
          </p>
        </div>

        {/* CENTRAL IMAGES (Fixed Dimensions) */}
        <div className="md:col-start-4 md:col-end-10 relative flex justify-center order-1 md:order-2">
          {/* Main Image - Fixed Aspect Ratio Container */}
          <div 
            ref={mainImgRef} 
            className="relative w-[280px] h-[400px] sm:w-[350px] sm:h-[500px] lg:w-[450px] lg:h-[600px] overflow-hidden grayscale bg-zinc-100 flex-shrink-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop" 
              className="w-full h-full object-cover"
              alt="Campaign Main"
            />
          </div>

          {/* Floating Inset Image - Fixed Aspect Ratio Container */}
          <div 
            ref={insetImgRef} 
            className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 lg:-right-20 w-[160px] h-[240px] sm:w-[200px] sm:h-[300px] lg:w-[240px] lg:h-[340px] border-[10px] md:border-[15px] border-white shadow-2xl grayscale overflow-hidden z-20 hidden sm:block flex-shrink-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop" 
              className="w-full h-full object-cover"
              alt="Campaign Inset"
            />
          </div>
        </div>

        {/* DESIGN PHILOSOPHY (Right Side) */}
        <div 
          ref={rightTextRef} 
          className="md:col-start-10 md:col-end-13 flex flex-col items-start md:pl-12 md:pt-32 order-3 ml-14"
        >
          <h3 className="text-xs font-black uppercase tracking-widest mb-4">Design Philosophy</h3>
          <p className="text-[10px] lg:text-[11px] text-zinc-500 uppercase leading-relaxed tracking-wider font-medium max-w-[240px]">
            Juun.J's Persona collection channels the spirit of transformation, presenting oversized silhouettes and refined.
          </p>
        </div>

      </div>

      {/* BACKGROUND GRAIN */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] z-50"></div>
    </section>
  );
};

export default CampaignSection;