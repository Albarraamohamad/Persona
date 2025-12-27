import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import your videos
import v1 from '/src/assets/blazev1.mp4';
import v2 from '/src/assets/blazev2.mp4';
import v3 from '/src/assets/blazev3.mp4';
import v4 from '/src/assets/blazev4.mp4';
import v5 from '/src/assets/fn.mp4';

gsap.registerPlugin(ScrollTrigger);

export default function PreviousCampaign() {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);

  const campaigns = [
    { title: 'MODULE', season: 'Fall/Winter 2020', video: v1 },
    { title: 'SEOUL SOUL', season: 'Spring/Summer 2018', video: v2 },
    { title: 'JUUN.JSET', season: 'Fall/Winter 2022', video: v3 },
    { title: 'SKIN', season: 'Spring/Summer 2018', video: v4 },
    { title: 'LAPPED', season: 'Fall/Winter 2018', video: v5 },
    { title: 'ESSENCE', season: 'Spring/Summer 2021', video: v1 },
    { title: 'ARCHIVE', season: 'Fall/Winter 2019', video: v2 },
    { title: 'VISION', season: 'Spring/Summer 2022', video: v3 },
  ];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    
    // Function to calculate exact horizontal distance
    const getScrollAmount = () => {
      let containerWidth = scrollContainer.scrollWidth;
      return -(containerWidth - window.innerWidth);
    };

    let ctx = gsap.context(() => {
      // Create a timeline for pinning and scrolling
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top", // Stops/Pins the section at the top of the screen
          end: () => `+=${scrollContainer.scrollWidth}`, // How long the pin lasts
          pin: true,
          scrub: 1, // Smoothly links scroll to movement
          invalidateOnRefresh: true, // Recalculates on resize (Critical Fix)
          anticipatePin: 1,
        }
      });

      // Background transition to black
      tl.to(sectionRef.current, {
        backgroundColor: "#000",
        duration: 0.2
      }, 0);

      // Horizontal movement
      tl.to(scrollContainer, {
        x: getScrollAmount,
        ease: "none",
      }, 0);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white overflow-hidden">
      <div 
        ref={scrollRef} 
        className="h-screen flex items-center will-change-transform flex-nowrap"
        style={{ width: "fit-content" }}
      >
        {/* Horizontal Title */}
        <div className="flex-shrink-0 px-[10vw]">
          <h2 className="text-[12vw] font-black tracking-tighter leading-none uppercase text-white">
            Previous <br /> 
            <span className="text-zinc-500">Campaigns</span>
          </h2>
        </div>

        {/* Video Items */}
        {campaigns.map((campaign, idx) => (
          <div key={idx} className="flex-shrink-0 h-screen flex items-center">
            <div className="h-screen w-auto relative">
              <video 
                src={campaign.video} 
                autoPlay muted loop playsInline
                className="h-full w-auto max-w-none transition-transform duration-700"
              />
              <div className="absolute bottom-10 left-10">
                <h3 className="text-white text-3xl font-black uppercase">{campaign.title}</h3>
                <p className="text-zinc-400 text-[10px] tracking-[0.4em] uppercase">{campaign.season}</p>
              </div>
            </div>
          </div>
        ))}
        
        {/* Extra spacer at the end to prevent abrupt stop */}
        <div className="flex-shrink-0 w-[20vw]" />
      </div>
    </section>
  );
}