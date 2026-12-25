import { useRef } from 'react'
import styles from './Hero.module.css'
import VEDLogoCanvas from './VEDLogoCanvas'
import HeroAtmosphere from './HeroAtmosphere'
import HeroText from './HeroText'
import ScrollCue from './ScrollCue'

export default function Hero() {
    const heroRef = useRef(null)
    const heroTextRef = useRef(null)
    const scrollCueRef = useRef(null)

    return (
        <section className={styles.hero} id="hero" ref={heroRef}>

            {/* Layer 1 — depth particles + ambient purple glows */}
            <HeroAtmosphere heroRef={heroRef} />

            {/* Layer 3 — VED dot-matrix + chip morph canvas */}
            <VEDLogoCanvas
                heroRef={heroRef}
                heroTextRef={heroTextRef}
                scrollCueRef={scrollCueRef}
            />

            {/* Layer 4 — "VLSI & Embedded Design Club / MIT BLR" */}
            <div className={styles.heroContent}>
                <HeroText ref={heroTextRef} />
            </div>

            {/* Layer 5 — scroll cue chevron */}
            <ScrollCue ref={scrollCueRef} />

            {/* Chip recognition label — fades in during chip hold phase */}
            <div
                id="chip-label"
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    bottom: 'clamp(24px, 5vh, 56px)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    opacity: 0,
                    zIndex: 6,
                    pointerEvents: 'none',
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                }}
            >
                <p style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '10px',
                    letterSpacing: '0.38em',
                    color: 'rgba(230,232,240,0.95)', // ── PREMIUM FIX: High-contrast icy silver
                    textTransform: 'uppercase',
                    marginBottom: '7px',
                    textShadow: '0 0 12px rgba(255,255,255,0.3)', // Faint purple bloom for integration
                }}>
                    System-on-Chip Architecture
                </p>
                <p style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: '10px',
                    letterSpacing: '0.22em',
                    color: 'rgba(255,255,255,0.72)', // ── PREMIUM FIX: Crisp silver subtitle
                    textTransform: 'uppercase',
                }}>
                    SKY130 · 130nm · MIT Bangalore
                </p>
            </div>
        </section>
    )
}