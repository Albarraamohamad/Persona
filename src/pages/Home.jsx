import React, { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../App.css'

import FynsecHero from '../components/Hero'
import CampaignShowcase from '../components/Highlights'
import Fynsec from '../components/Fynsec'
import PreviousCampaign from '../components/Slide'
import EditorialSection from '../components/Footer'
import Contact from '../components/Contact'
import MatsudaSection from '../components/Wow'
import AuraleeSection from '../components/Aura'
import Here from '../components/Here'
import IntroReveal from '../components/IntroReveal'

gsap.registerPlugin(ScrollTrigger)

const Home = () => {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1, // Smoothness intensity
      wheelMultiplier: 1,
      gestureOrientation: 'vertical',
      normalizeWheel: true, // Crucial for fixing scroll errors
      smoothWheel: true,
    })

    // Sync Lenis with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    // Optional: Add a "center pinning" behavior to standard sections
    // This makes vertical sections stay centered briefly before continuing
    const sections = document.querySelectorAll('.vertical-pin');
    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        pin: true,
        pinSpacing: true, // This creates the "stop" effect
        end: "+=100%", // How long it stays stopped
      });
    });

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
      ScrollTrigger.getAll().forEach(t => t.kill());
    }
  }, [])

  return (
    <main className='bg-white overflow-hidden'>
      <IntroReveal/>
        <FynsecHero />
        <CampaignShowcase />
        <Fynsec />
        <PreviousCampaign />
        <MatsudaSection/>
        <AuraleeSection/>
        <Here/>
        <Contact/>
        <EditorialSection/>
    </main>
  )
}

export default Home