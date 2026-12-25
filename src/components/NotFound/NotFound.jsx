import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './NotFound.module.css'

const POWER_UP = 950 // ms from closing the switch to leaving for the home page

export default function NotFound() {
    const [closed, setClosed] = useState(false)
    const navigate = useNavigate()
    const timer = useRef(null)

    useEffect(() => () => clearTimeout(timer.current), [])

    function closeSwitch(e) {
        // New-tab clicks and reduced motion: behave like any other link
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        e.preventDefault()
        if (closed) return
        setClosed(true)
        timer.current = setTimeout(() => navigate('/'), POWER_UP)
    }

    return (
        <section className={`${styles.page} ${closed ? styles.closed : ''}`}>
            <p className={styles.code} aria-hidden="true">404</p>

            <Link to="/" className={styles.circuit} onClick={closeSwitch} aria-label="Close the switch and go to the home page">
                <span className={styles.label}>VDD</span>
                <span className={`${styles.wire} ${styles.live}`} />
                <svg className={styles.switch} viewBox="0 0 140 80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path className={styles.lever} d="M12 60H128" />
                    <circle cx="8" cy="60" r="5" fill="#000" />
                    <circle cx="132" cy="60" r="5" fill="#000" />
                </svg>
                <span className={styles.wire} />
                <span className={styles.label}>Home</span>
            </Link>

            <div className={styles.text}>
                <h1 className={styles.title}>This page is an open circuit</h1>
                <p className={styles.desc}>
                    The link is broken or the page has moved. Close the switch to get back home.
                </p>
            </div>
        </section>
    )
}
