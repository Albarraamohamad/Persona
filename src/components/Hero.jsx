import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const BlazeAgency = () => {
  const heroRef = useRef(null);
  const menuRef = useRef(null);
  const [designMode, setDesignMode] = useState('high');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // --- ANIMATION: Side Menu Drawer ---
  useEffect(() => {
    if (isMenuOpen) {
      // Slide menu in
      gsap.to(menuRef.current, { 
        x: 0, 
        duration: 1, 
        ease: "expo.out" 
      });
      // Stagger link entrance
      gsap.fromTo(".menu-link", 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, delay: 0.3, ease: "power4.out" }
      );
    } else {
      // Slide menu out
      gsap.to(menuRef.current, { 
        x: "100%", 
        duration: 0.8, 
        ease: "expo.inOut" 
      });
    }
  }, [isMenuOpen]);

  // --- ANIMATION: Page Entrance ---
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".persona-text", {
        y: 150,
        opacity: 0,
        duration: 1.8,
        ease: "expo.out",
        delay: 0.2
      });
      
      gsap.from(".nav-tab", {
        y: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      });
    }, heroRef);
    
    return () => ctx.revert();
  }, []);

  const navLinks = [
    { name: "About", href: "#" },
    { name: "Campaign", href: "#" },
    { name: "Archive", href: "#" },
    { name: "Contact", href: "#" }
  ];

  return (
    <div 
      ref={heroRef} 
      className={`h-screen w-screen transition-colors duration-700 font-sans overflow-hidden flex items-center justify-center
        ${designMode === 'high' ? 'bg-black' : 'bg-zinc-300'}`}
    >
      
      {/* --- MOBILE/SIDE DRAWER MENU --- */}
      <div 
        ref={menuRef}
        className={`fixed top-0 right-0 h-full w-full sm:w-[450px] z-[100] translate-x-full shadow-[0_0_100px_rgba(0,0,0,0.5)] p-12 flex flex-col justify-center gap-6
          ${designMode === 'high' ? 'bg-black text-white' : 'bg-zinc-100 text-black'}`}
      >
        <button 
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-10 right-10 text-[10px] uppercase tracking-[0.4em] font-black opacity-50 hover:opacity-100 transition-opacity"
        >
          Close [×]
        </button>
        
        <div className="flex flex-col gap-4">
          {navLinks.map((link, i) => (
            <a 
              key={i} 
              href={link.href} 
              onClick={() => setIsMenuOpen(false)}
              className="menu-link text-6xl sm:text-7xl font-black tracking-tighter hover:italic transition-all duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="mt-20 border-t border-current/10 pt-10">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 leading-relaxed">
            Based in Seoul / Global Creative Collective <br />
            ©2025 BLAZE. Studio
          </p>
        </div>
      </div>

      {/* --- MAIN CONTENT FRAME --- */}
      <div className="relative w-full h-full overflow-hidden">
        
        <div className={`relative w-full h-full transition-colors duration-1000 overflow-hidden flex flex-col
          ${designMode === 'high' ? 'bg-white' : 'bg-black'}`}
        >
          
          {/* --- HEADER --- */}
          <header className="absolute top-0 left-0 w-full flex justify-between items-start z-50 pointer-events-none">
            {/* Logo Section */}
            <div className={`nav-tab px-6 sm:px-10 py-5 rounded-br-[2.5rem] flex items-center gap-12 relative pointer-events-auto transition-colors duration-700
              ${designMode === 'high' ? 'bg-black text-white' : 'bg-zinc-200 text-black'}`}
            >
              <span className="font-black text-xl tracking-tighter h1">VAST</span>
              <nav className="hidden lg:flex gap-8 text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500">
                {navLinks.slice(0,3).map(link => (
                  <a key={link.name} href={link.href} className="hover:text-current transition-colors">{link.name}</a>
                ))}
              </nav>
            </div>

            {/* Menu/Contact Button Section */}
            <div className={`nav-tab px-6 sm:px-8 py-5 rounded-bl-[2.5rem] relative pointer-events-auto transition-colors duration-700
              ${designMode === 'high' ? 'bg-black text-white' : 'bg-zinc-200 text-black'}`}
            >
              {/* Hamburger: Visible on small/medium screens */}
              <button 
                onClick={() => setIsMenuOpen(true)}
                className="lg:hidden text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3"
              >
                Menu 
                <div className="flex flex-col gap-1">
                  <span className={`w-5 h-[2px] transition-colors ${designMode === 'high' ? 'bg-white' : 'bg-black'}`}></span>
                  <span className={`w-3 h-[2px] transition-colors ${designMode === 'high' ? 'bg-white' : 'bg-black'}`}></span>
                </div>
              </button>

              {/* Desktop Contact: Hidden on mobile */}
              <button className="hidden lg:flex text-[10px] font-black uppercase tracking-[0.2em] items-center gap-2 group">
                Contact Us <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </button>
            </div>
          </header>

          {/* --- HERO BODY --- */}
          <main className="flex-1 relative flex flex-col items-center justify-center px-6 text-center overflow-hidden">
            <h1 className={` h1 persona-text  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12vw]  tracking-[-0.06em] leading-none select-none z-0 whitespace-nowrap transition-colors duration-1000
              ${designMode === 'high' ? 'text-black' : 'text-white'}`}
            >
              PERSONA
            </h1>

            {/* Content Overlays */}
            <div className={`absolute bottom-16 sm:bottom-20 left-6 sm:left-20 text-left max-w-xs z-20 pointer-events-auto transition-opacity duration-700 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}>
              <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-4 ${designMode === 'high' ? 'text-black' : 'text-zinc-400'}`}>
                Our Campaign
              </h3>
              <p className={`text-[9px] uppercase tracking-wider leading-relaxed ${designMode === 'high' ? 'text-zinc-400' : 'text-zinc-500'}`}>
                Unfolding new stories through oversized silhouettes and avant-garde styling.
              </p>
            </div>
          </main>

          {/* --- FOOTER (Design Mode Switcher) --- */}
          <footer className="absolute bottom-0 right-0 z-50 pointer-events-auto">
            <div className={`px-6 sm:px-10 py-5 rounded-tl-[2.5rem] flex items-center gap-6 relative transition-colors duration-700
              ${designMode === 'high' ? 'bg-black text-white' : 'bg-zinc-200 text-black'}`}
            >
              <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-500 font-black hidden sm:inline">
                Mode:
              </span>
              <div className={`flex rounded-full p-1 border transition-colors ${designMode === 'high' ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-300 border-zinc-400'}`}>
                <button 
                  onClick={() => setDesignMode('high')} 
                  className={`px-5 py-1.5 rounded-full text-[9px] font-black transition-all duration-500
                    ${designMode === 'high' ? 'bg-white text-black shadow-lg' : 'text-zinc-600 hover:text-black'}`}
                >
                  High
                </button>
                <button 
                  onClick={() => setDesignMode('low')} 
                  className={`px-5 py-1.5 rounded-full text-[9px] font-black transition-all duration-500
                    ${designMode === 'low' ? 'bg-black text-white shadow-lg' : 'text-zinc-600 hover:text-white'}`}
                >
                  Low
                </button>
              </div>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
};

export default BlazeAgency;