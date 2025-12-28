import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Reveal Animation for the Heading
      gsap.from(".contact-title", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        }
      });

      // 2. Subtle Parallax for the Background Text
      gsap.to(".bg-watermark", {
        y: -100,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      // 3. Magnetic Button Effect
      const button = buttonRef.current;
      const onMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = button.getBoundingClientRect();
        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);
        
        gsap.to(button, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.5,
          ease: "power2.out"
        });
      };

      const onMouseLeave = () => {
        gsap.to(button, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.3)"
        });
      };

      button.addEventListener("mousemove", onMouseMove);
      button.addEventListener("mouseleave", onMouseLeave);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden px-6 py-30"
    >
      {/* Background Watermark (Similar to 'VAST' in your logo) */}
      <div className="bg-watermark absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
        <h2 className="text-[40vw] font-black tracking-tighter text-white">VAST</h2>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl">
        
        <div className="overflow-hidden mb-2">
          <h2 className="contact-title text-zinc-500 text-[1.5vw] uppercase tracking-[0.6em] font-light">
            Share Your Vision
          </h2>
        </div>

        <div className="overflow-hidden">
          <h1 className="contact-title text-white text-[9vw] lg:text-[7vw] font-bold leading-[1.1] uppercase tracking-tighter">
            READY FOR YOUR <br /> 
            <span className="text-zinc-400">NEXT PROJECT?</span>
          </h1>
        </div>

        {/* Action Button */}
        <div className="mt-16 flex flex-col items-center">
          <a 
            href="mailto:contact@lainweb.com"
            ref={buttonRef}
            className="group relative px-12 py-5 border border-white/20 rounded-full flex items-center justify-center transition-colors duration-500 hover:bg-white overflow-hidden"
          >
            <span className="relative z-10 text-white text-sm font-bold tracking-[0.2em] uppercase transition-colors duration-500 group-hover:text-black">
              CONTACT@LAINWEB.COM
            </span>
          </a>
          
          <p className="contact-title mt-8 text-zinc-600 text-[10px] uppercase tracking-[0.5em] font-medium">
            ( Click to Start )
          </p>
        </div>
      </div>

      {/* Aesthetic Side Labels */}
      <div className="absolute bottom-10 left-10 hidden lg:block">
        <p className="text-[9px] text-zinc-800 tracking-[0.8em] rotate-[-90deg] origin-left">
          EST. 2025 / CORE
        </p>
      </div>
      
      <div className="absolute bottom-10 right-10 hidden lg:block text-right">
        <p className="text-[9px] text-zinc-800 tracking-[0.4em] uppercase">
          Based in Seoul <br /> Global Delivery
        </p>
      </div>
    </section>
  );
};

export default Contact;