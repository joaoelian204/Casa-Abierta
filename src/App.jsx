import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import IntroPanel from './components/IntroPanel';
import Chapter1 from './components/Chapter1';
import Chapter2 from './components/Chapter2';
import Chapter3 from './components/Chapter3';
import Chapter4 from './components/Chapter4';
import Simulator from './components/Simulator';
import Credits from './components/Credits';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const panelsCount = 7; // Intro + Cap 1-4 + Simulator + Credits

  useEffect(() => {
    const container = containerRef.current;
    
    // Set horizontal container width dynamically based on panel count
    container.style.width = `${panelsCount * 100}vw`;

    const pinTween = gsap.to(container, {
      x: () => -(panelsCount - 1) * window.innerWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        pin: true,
        start: 'top top',
        scrub: 1.1,
        snap: {
          snapTo: 1 / (panelsCount - 1),
          duration: { min: 0.25, max: 0.65 },
          delay: 0.08,
          ease: 'power1.inOut'
        },
        end: () => `+=${(panelsCount - 1) * window.innerWidth}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const prog = self.progress;
          setProgress(prog * 100);
          
          // Calculate active slide index
          const idx = Math.round(prog * (panelsCount - 1));
          setActiveIdx(idx);
        }
      }
    });

    return () => {
      pinTween.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleDotClick = (idx) => {
    const totalScrollHeight = (panelsCount - 1) * window.innerWidth;
    const targetScroll = (idx / (panelsCount - 1)) * totalScrollHeight;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Progress Bar */}
      <div id="prog" style={{ width: `${progress}%` }}></div>

      {/* Navigation Headers */}
      <nav id="nav">
        <div id="nav-logo">DETRÁS DE LAS CIFRAS</div>
        <div id="nav-ch" style={{ opacity: progress > 2 ? 1 : 0 }}>
          ECUADOR 2007 &ndash; 2026
        </div>
      </nav>

      {/* Navigation Dots */}
      <div id="dots">
        {Array.from({ length: panelsCount }).map((_, idx) => (
          <div
            key={idx}
            className={`dot ${activeIdx === idx ? 'active' : ''}`}
            onClick={() => handleDotClick(idx)}
            title={`Sección ${idx + 1}`}
          />
        ))}
      </div>

      {/* Scroll Hint */}
      <div id="sh" style={{ opacity: progress > 5 ? 0 : 1 }}>
        SCROLL
      </div>

      {/* Horizontal Scrollytelling Panels */}
      <div id="container" ref={containerRef}>
        <IntroPanel />
        <Chapter1 />
        <Chapter2 />
        <Chapter3 />
        <Chapter4 />
        <Simulator />
        <Credits />
      </div>
    </>
  );
}
