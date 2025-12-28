import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SplitFooter = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Reveal all footer elements with a staggered slide-up
      gsap.from(".footer-reveal", {
        y: 60,
        opacity: 0,
        stagger: 0.08,
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        }
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative w-full bg-black text-white uppercase overflow-hidden font-sans">
      
      {/* 1. Large CTA Section */}
      <div className="h-[40vh] bg-black text-white flex flex-col items-center justify-center relative px-10 border-b border-white/5">
        <p className="footer-reveal text-[10px] tracking-[0.8em] mb-10 opacity-40">JOIN THE UNIVERSE</p>
        <button className="footer-reveal group flex items-center gap-8 text-3xl md:text-5xl font-black tracking-tighter hover:text-[#ccff00] transition-colors duration-500">
          BECOME A MEMBER 
          <span className="group-hover:translate-x-4 transition-transform duration-500 text-3xl">→</span>
        </button>
      </div>

      {/* 2. Moving Ticker (Enhanced with more text) */}
      <div className="w-full py-6 border-b border-white/10 bg-black overflow-hidden flex whitespace-nowrap">
        <div className="flex animate-marquee items-center">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-10 px-5 text-[10px] tracking-[0.5em] font-medium">
              <span className="text-white">NEW ARRIVALS EVERY MONDAY</span>
              <div className="w-1.5 h-1.5 rotate-45 bg-[#ccff00]" />
              <span className="text-zinc-500">WORLDWIDE EXPRESS SHIPPING</span>
              <div className="w-1.5 h-1.5 rotate-45 bg-zinc-700" />
              <span className="text-white">VAST® ARCHIVE SALE NOW LIVE</span>
              <div className="w-1.5 h-1.5 rotate-45 bg-[#ccff00]" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Main Link Grid (6 Columns on Large Screens) */}
      <div className="px-10 py-24 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-16 gap-x-8">
        
        {/* Col 1: Brand */}
        <div className="footer-reveal space-y-6">
          <h4 className="text-[11px] font-black tracking-widest text-[#ccff00]">COLLECTIONS</h4>
          <ul className="text-[10px] tracking-[0.2em] text-zinc-500 space-y-3">
            <li className="hover:text-white transition-colors cursor-pointer">SS/2025 SERIES</li>
            <li className="hover:text-white transition-colors cursor-pointer">CORE ESSENTIALS</li>
            <li className="hover:text-white transition-colors cursor-pointer">VAST LAB™</li>
            <li className="hover:text-white transition-colors cursor-pointer">COLLABORATIONS</li>
            <li className="hover:text-white transition-colors cursor-pointer">ACCESSORIES</li>
          </ul>
        </div>

        {/* Col 2: Stores */}
        <div className="footer-reveal space-y-6">
          <h4 className="text-[11px] font-black tracking-widest text-white">RETAIL</h4>
          <ul className="text-[10px] tracking-[0.2em] text-zinc-500 space-y-3">
            <li className="hover:text-white transition-colors cursor-pointer">SEOUL FLAGSHIP</li>
            <li className="hover:text-white transition-colors cursor-pointer">PARIS ATELIER</li>
            <li className="hover:text-white transition-colors cursor-pointer">TOKYO CONCEPT</li>
            <li className="hover:text-white transition-colors cursor-pointer">NEW YORK LOFT</li>
            <li className="hover:text-white transition-colors cursor-pointer">STOCKISTS</li>
          </ul>
        </div>

        {/* Col 3: Assistance */}
        <div className="footer-reveal space-y-6">
          <h4 className="text-[11px] font-black tracking-widest text-white">HELP</h4>
          <ul className="text-[10px] tracking-[0.2em] text-zinc-500 space-y-3">
            <li className="hover:text-white transition-colors cursor-pointer">TRACK ORDER</li>
            <li className="hover:text-white transition-colors cursor-pointer">RETURNS & EXCHANGES</li>
            <li className="hover:text-white transition-colors cursor-pointer">SIZE GUIDE</li>
            <li className="hover:text-white transition-colors cursor-pointer">SHIPPING INFO</li>
            <li className="hover:text-white transition-colors cursor-pointer">FAQ</li>
          </ul>
        </div>

        {/* Col 4: Corporate */}
        <div className="footer-reveal space-y-6">
          <h4 className="text-[11px] font-black tracking-widest text-white">COMPANY</h4>
          <ul className="text-[10px] tracking-[0.2em] text-zinc-500 space-y-3">
            <li className="hover:text-white transition-colors cursor-pointer">OUR STORY</li>
            <li className="hover:text-white transition-colors cursor-pointer">SUSTAINABILITY</li>
            <li className="hover:text-white transition-colors cursor-pointer">CAREERS</li>
            <li className="hover:text-white transition-colors cursor-pointer">PRESS ENQUIRIES</li>
          </ul>
        </div>

        {/* Col 5: Social */}
        <div className="footer-reveal space-y-6">
          <h4 className="text-[11px] font-black tracking-widest text-white">SOCIAL</h4>
          <ul className="text-[10px] tracking-[0.2em] text-zinc-500 space-y-3">
            <li className="hover:text-white transition-colors cursor-pointer">INSTAGRAM</li>
            <li className="hover:text-white transition-colors cursor-pointer">TIKTOK</li>
            <li className="hover:text-white transition-colors cursor-pointer">WEIBO</li>
            <li className="hover:text-white transition-colors cursor-pointer">PINTEREST</li>
          </ul>
        </div>

        {/* Col 6: Legal */}
        <div className="footer-reveal space-y-6">
          <h4 className="text-[11px] font-black tracking-widest text-white">LEGAL</h4>
          <ul className="text-[10px] tracking-[0.2em] text-zinc-500 space-y-3">
            <li className="hover:text-white transition-colors cursor-pointer">PRIVACY POLICY</li>
            <li className="hover:text-white transition-colors cursor-pointer">TERMS OF SERVICE</li>
            <li className="hover:text-white transition-colors cursor-pointer">COOKIE SETTINGS</li>
            <li className="hover:text-white transition-colors cursor-pointer">ACCESSIBILITY</li>
          </ul>
        </div>
      </div>

      {/* 4. Newsletter + Contact Bar */}
      <div className="px-10 py-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        <div className="footer-reveal w-full md:w-auto">
          <p className="text-[10px] tracking-[0.3em] text-zinc-500 mb-4">SUBSCRIBE TO UPDATES</p>
          <div className="flex border-b border-white/20 w-full md:w-96">
            <input 
              type="text" 
              placeholder="YOUR@EMAIL.COM" 
              className="bg-transparent border-none text-[11px] py-2 w-full focus:ring-0 placeholder:text-zinc-800"
            />
            <button className="text-[11px] hover:text-[#ccff00] transition-colors">SUBMIT</button>
          </div>
        </div>
        <div className="footer-reveal text-right">
          <p className="text-[10px] tracking-[0.3em] text-zinc-500 mb-2">GENERAL INQUIRIES</p>
          <p className="text-lg font-bold hover:text-[#ccff00] cursor-pointer transition-colors tracking-tighter">HELLO@VAST-OFFICIAL.COM</p>
        </div>
      </div>

      {/* 5. Final Copyright Bottom */}
      <div className="px-10 py-10 flex justify-between items-center border-t border-white/5 text-[9px] text-zinc-700 tracking-[0.5em] font-bold">
        <div className="flex gap-10">
          <span>VAST™ INDUSTRIES</span>
          <span className="hidden md:inline">VERSION 2.0.25</span>
        </div>
        <span>ALL RIGHTS RESERVED // © 2025</span>
      </div>

      {/* Marquee Animation CSS */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </footer>
  );
};

export default SplitFooter;