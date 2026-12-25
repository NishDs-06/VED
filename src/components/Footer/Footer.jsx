import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const EMAIL = 'vedclub.mit@manipal.edu'

const PAGES = [
    ['Announcements', '/announcements'],
    ['Projects & Research', '/projects'],
    ['Events', '/events'],
    ['Team', '/team'],
]

const SOCIALS = [
    ['Instagram', 'https://www.instagram.com/ved.mitblr'],
    ['LinkedIn', 'https://www.linkedin.com/company/ved-mitblr/'],
]

// Links to the page you are already on do nothing on their own, so take people back to its top
const toTop = () => window.__scrollToTop?.()

export default function Footer() {
    return (
        <footer className={styles.footer} id="connect">
            <div className={styles.top}>
                <a href={`mailto:${EMAIL}`} className={styles.cta}>
                    <span className={styles.ctaHeading}>
                        Wanna<br />
                        <span className={styles.ctaLine}>
                            Connect?
                            <span className={styles.ctaIcon} aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M7 17L17 7M8 7h9v9" />
                                </svg>
                            </span>
                        </span>
                    </span>
                    <span className={styles.email}>{EMAIL}</span>
                </a>

                <nav className={styles.links} aria-label="Footer">
                    <ul>
                        {SOCIALS.map(([label, href]) => (
                            <li key={label}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
                        ))}
                    </ul>
                    <ul>
                        {PAGES.map(([label, to]) => (
                            <li key={label}>
                                <Link to={to} onClick={() => { if (window.location.pathname === to) toTop() }}>{label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className={styles.brand}>
                <span className={styles.wordmark}>VED</span>
                <div className={styles.about}>
                    <p className={styles.club}>VLSI &amp; Embedded Design Club</p>
                    <p>MIT Bangalore</p>
                    <p className={styles.tagline}>Innovate. Integrate. Fabricate.<br />Silicon to System.</p>
                </div>
            </div>

            <div className={styles.strip}>
                <p>© 2026 VED, MIT Bangalore</p>
                <p>
                    Crafted by{' '}
                    <a href="https://nishds-06.github.io/" target="_blank" rel="noopener noreferrer">Nishanth D'Souza</a>
                    , Technical Lead
                </p>
            </div>
        </footer>
    )
}
