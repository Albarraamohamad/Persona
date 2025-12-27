import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import img2 from '/src/assets/img2.webp'
import img3 from '/src/assets/img3.webp'
import img4 from '/src/assets/img4.webp'

gsap.registerPlugin(ScrollTrigger);

export default function EditorialVision() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const centralImageRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
          toggleActions: "play none none reverse"
        }
      });

      // Subtle entrance
      tl.from(centralImageRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out'
      })
      .from(".wide-text-line", {
        x: (i) => i % 2 === 0 ? -50 : 50, // Staggered horizontal slide
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'expo.out'
      }, "-=1");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const sideImages = [
    img2,
    img3,
    img4
  ];

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen bg-white overflow-hidden flex items-center justify-center font-sans"
    >
      {/* 1. BACKGROUND SIDE GALLERIES (Faded/Blurred like Screenshot) */}
      <div className="absolute inset-0 flex items-center justify-between px-10 opacity-20 pointer-events-none">
        <div className="flex gap-4">
          {sideImages.map((img, i) => (
            <img key={i} src={img} className="w-24 h-36 object-cover grayscale blur-[1px]" />
          ))}
        </div>
        <div className="flex gap-4">
          {sideImages.map((img, i) => (
            <img key={i} src={img} className="w-24 h-36 object-cover grayscale blur-[1px]" />
          ))}
        </div>
      </div>

      {/* 2. CENTRAL SUBJECT */}
      <div 
        ref={centralImageRef}
        className="relative z-10 w-[300px] h-[450px] sm:w-[380px] sm:h-[550px] lg:w-[450px] lg:h-[650px] overflow-hidden"
      >
        <img 
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80"
          alt="Main Model"
          className="w-full h-full object-cover grayscale"
        />
      </div>

      {/* 3. OVERLAY TEXT (Thin & Wide) */}
      <div 
        ref={titleRef}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none"
      >
        <h2 className="flex flex-col items-center text-black uppercase leading-[0.85]">
          {/* Using scale-x to increase width while keeping lines thin */}
          <span className=" text-black wide-text-line text-[10vw] font-extralight tracking-[-0.05em] scale-x-125 origin-center">
            Uncover A
          </span>
          <span className=" text-black wide-text-line text-[10vw] font-extralight tracking-[-0.05em] scale-x-125 origin-center">
            New Vision
          </span>
          <span className="text-black wide-text-line text-[10vw] font-extralight tracking-[-0.05em] scale-x-125 origin-center">
            Of Fashion
          </span>
          <span className="text-black wide-text-line text-[10vw] font-extralight tracking-[-0.05em] scale-x-125 origin-center">
            With Persona
          </span>
        </h2>

        {/* BOTTOM PHILOSOPHY TEXT */}
        <div className="absolute bottom-[10%] right-[10%] max-w-[250px] text-right">
          <p className="text-[10px] text-black/60 uppercase leading-relaxed tracking-widest font-light">
            Persona redefines modern menswear and invites you to explore fashion with a fresh perspective.
          </p>
        </div>
      </div>

      {/* STYLING FOR THE OVERLAY EFFECT */}
     
    </section>
  );
}