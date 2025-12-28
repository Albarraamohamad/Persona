import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MatsudaSection = () => {
  const containerRef = useRef(null);
  const marqueeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Marquee Animation
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 20,
        ease: "none",
      });

      // 2. Hero Text Reveal
      gsap.from(".hero-text", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".hero-text",
          start: "top 80%",
        }
      });

      // 3. Image Grid Reveal
      gsap.from(".insta-img", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".insta-grid",
          start: "top 75%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-white text-black font-sans overflow-hidden">
      
      {/* Heritage Section */}
      <section className="py-20 px-10 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative">
          <h1 className="text-6xl font-black leading-none uppercase tracking-tighter">
            Heritage Style<br />Modern Style
          </h1>
          <img 
            src="https://images.unsplash.com/photo-1509633042945-b7498fba2460?auto=format&fit=crop&q=80&w=800" 
            alt="Model" 
            className="w-full mt-10 object-cover grayscale"
          />
        </div>
        <div className="space-y-12 max-w-md">
          <div>
            <h3 className="font-bold uppercase tracking-widest text-sm mb-2 underline decoration-1 underline-offset-4">Heritage Craftsmanship</h3>
            <p className="text-xs leading-relaxed text-gray-600">Each pair of Matsuda eyewear is meticulously hand-crafted, blending traditional Japanese techniques with modern innovation.</p>
          </div>
          <div>
            <h3 className="font-bold uppercase tracking-widest text-sm mb-2 underline decoration-1 underline-offset-4">Premium Materials</h3>
            <p className="text-xs leading-relaxed text-gray-600">We use only the finest Japanese acetate and titanium, ensuring durability, comfort, and a luxurious feel.</p>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-black text-white py-32 px-6 text-center">
        <div className="hero-text max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold uppercase leading-tight tracking-tight">
            "Disrupting the norm, and shaping a new reality by challenging the status quo"
          </h2>
          <button className="mt-10 px-8 py-3 border border-white rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
            Explore Product
          </button>
        </div>
      </section>

      {/* Infinite Marquee */}
      <div className="bg-black border-y border-zinc-800 py-6 overflow-hidden whitespace-nowrap">
        <div ref={marqueeRef} className="flex gap-10 items-center">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-10">
              <span className="text-4xl font-black uppercase tracking-tighter text-white">Unparalleled Craftsmanship</span>
              <span className="text-4xl text-white">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Instagram Grid */}
      <section className="py-20 px-4">
        <h3 className="text-center font-bold tracking-widest mb-10 uppercase">Instagram @MatsudaEyewear</h3>
        <div className="insta-grid grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="insta-img aspect-[3/4] bg-zinc-200 overflow-hidden relative group">
              <img 
                src={`https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=800&auto=format&fit=crop`} 
                alt="Social" 
                className="w-full h-full object-cover grayscale hover:scale-110 transition-transform duration-700"
              />
              {item === 2 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white rounded-full p-4 shadow-xl">
                    <span className="text-[10px] font-bold">#MATSUDA</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer Branding */}
      <section className="bg-zinc-100 py-20 px-10 grid md:grid-cols-2 items-center gap-10">
        <div className="relative">
          <h2 className="text-8xl font-black leading-[0.8] uppercase opacity-20 absolute -top-10 -left-5">FRAME</h2>
          <h2 className="text-7xl font-black leading-none uppercase relative z-10">Frame Makes<br />Stylist</h2>
        </div>
        <div className="grayscale">
          <img 
            src="https://images.unsplash.com/photo-1614786269829-d24616faf56d?auto=format&fit=crop&q=80&w=800" 
            alt="Portrait" 
            className="w-full max-w-sm ml-auto"
          />
        </div>
      </section>
    </div>
  );
};

export default MatsudaSection;