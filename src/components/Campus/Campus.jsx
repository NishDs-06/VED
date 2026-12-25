import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Campus.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function Campus() {
    const containerRef = useRef(null);
    const videoRef = useRef(null);
    const textRef = useRef(null);
    const overlayRef = useRef(null);

    useLayoutEffect(() => {
        let mm = gsap.matchMedia();

        mm.add("(min-width: 769px)", () => {
            const vh = window.innerHeight;
            const vw = window.innerWidth;
            const widthPx = vw * 0.47; // 47vw width
            const heightPx = widthPx * (9 / 16); // 16:9 aspect ratio
            const topPct = ((vh - heightPx) / 2 / vh) * 100;

            const videoEl = videoRef.current.querySelector('video');

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: '+=110%',
                    pin: true,
                    scrub: 0.6,
                    refreshPriority: -1,
                }
            });

            tl.fromTo(overlayRef.current, { opacity: 0.1 }, { opacity: 0.3, duration: 1 }, 0)
              .fromTo(videoRef.current, {
                  clipPath: 'inset(0% 0% 0% 0% round 0px)'
              }, {
                  clipPath: `inset(${topPct}% 5% ${topPct}% 48% round 12px)`,
                  duration: 1,
                  ease: 'power3.inOut'
              }, 0)
              .fromTo(videoEl, {
                  x: '0vw'
              }, {
                  x: '14vw',
                  duration: 1,
                  ease: 'power3.inOut'
              }, 0)
              .fromTo(textRef.current.children, {
                  y: 40,
                  opacity: 0,
                  filter: 'blur(8px)'
              }, {
                  y: 0,
                  opacity: 1,
                  filter: 'blur(0px)',
                  duration: 0.6,
                  stagger: 0.1,
                  ease: 'power2.out'
              }, 0.62);
              
            return () => { tl.kill(); };
        });

        mm.add("(max-width: 768px)", () => {
            const videoEl = videoRef.current.querySelector('video');
            const vh = containerRef.current.clientHeight;
            const vw = window.innerWidth;
            const widthPx = vw * 0.90; // 90vw width
            const heightPx = widthPx * (9 / 16); // 16:9 aspect ratio
            const heightPct = (heightPx / vh) * 100;
            const bottomPct = 100 - 10 - heightPct;

            // The whole 16:9 video, sized to cover the screen. It then shrinks to exactly fill the
            // card, so the card shows the building and not just the sky above it.
            const videoH = Math.max(vh, vw * (9 / 16));
            const videoW = videoH * (16 / 9);
            gsap.set(videoEl, {
                position: 'absolute', width: videoW, height: videoH, maxWidth: 'none',
                left: (vw - videoW) / 2, top: (vh - videoH) / 2,
            });

            // Copy sits under the video card rather than over the middle of the screen
            gsap.set(textRef.current, { top: vh * 0.1 + heightPx + 28 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: '+=80%',
                    pin: true,
                    scrub: 0.6,
                    refreshPriority: -1,
                }
            });

            tl.fromTo(overlayRef.current, { opacity: 0.1 }, { opacity: 0.3, duration: 1 }, 0)
              .fromTo(videoRef.current, {
                  clipPath: 'inset(0% 0% 0% 0% round 0px)',
                  opacity: 1
              }, {
                  clipPath: `inset(10% 5% ${bottomPct}% 5% round 12px)`,
                  opacity: 1,
                  duration: 1,
                  ease: 'power3.inOut'
              }, 0)
              .fromTo(videoEl, { scale: 1, y: 0 }, {
                  scale: widthPx / videoW,
                  y: vh * 0.1 + heightPx / 2 - vh / 2,
                  duration: 1,
                  ease: 'power3.inOut'
              }, 0)
              .fromTo(textRef.current.children, {
                  y: 30,
                  opacity: 0,
                  filter: 'blur(8px)'
              }, {
                  y: 0,
                  opacity: 1,
                  filter: 'blur(0px)',
                  duration: 0.6,
                  stagger: 0.1,
                  ease: 'power2.out'
              }, 0.62)
              .to({}, { duration: 0.4 });
              
            return () => { tl.kill(); };
        });

        ScrollTrigger.refresh();

        return () => mm.revert();
    }, []);

    return (
        <section className={styles.campusSection} ref={containerRef}>
            <div className={styles.videoWrapper} ref={videoRef}>
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    poster="/campus_poster.jpg"
                    className={styles.video}
                    src="/campus.mp4"
                />
                <div className={styles.overlay} ref={overlayRef}></div>
            </div>
            
            <div className={styles.textContainer} ref={textRef}>
                <h2 className={styles.title}>Our University</h2>
                <p className={styles.lead}>
                    VED is based at Manipal Institute of Technology, Bengaluru, and launched at its Innovation Centre in March 2026.
                </p>
                <p className={styles.description}>
                    Since then our members have fabricated MOS capacitors at CMTI, learned RISC-V from a Tenstorrent engineer, and met engineers from Google and Texas Instruments.
                </p>
            </div>
        </section>
    );
}
