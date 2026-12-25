import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import MosfetFigure from '../Events/MosfetFigure'
import styles from './Announcements.module.css'

/*
 * News, newest first after the lead story.
 *
 * to      Where the tile goes. `/events#<id>` opens that event (ids are in Events/events_data.js).
 * image   Name of a photo in /public/events. Leave it out for a text tile, with an optional `figure`
 *         number, or set art: 'mosfet' for the transistor drawing.
 * size    'lead' (2x2), 'wide' (2x1) or nothing (1x1). The desktop grid has 4 columns, so keep
 *         each row adding up to 4 and it stays free of gaps.
 */
const ANNOUNCEMENTS = [
    {
        id: 'powernext-winners', size: 'lead', tag: 'Results', date: '11 October 2026',
        title: 'PowerNext AI has its winners',
        desc: 'ADAAPT, VISION and Cyber Siege won their tracks after a 24-hour finale with the Central Power Research Institute.',
        image: 'powernext-1', alt: 'Participants, organisers and CPRI delegates at PowerNext AI',
        to: '/events#powernext-ai', action: 'See the event',
    },
    {
        id: 'google-talk', size: 'wide', tag: 'Tech talk', date: '28 October 2026',
        title: 'A Google engineer on low-power chips',
        desc: 'Shubham Sonawane took student questions on power, verification and VLSI careers.',
        image: 'lowpower-3', alt: 'Students talking with Shubham Sonawane after his talk',
        to: '/events#low-power-silicon', action: 'See the event',
    },
    {
        id: 'exec-committee', tag: 'Club', date: '28 October 2026',
        title: 'Meet the new Executive Committee',
        desc: 'Eleven members across marketing, events and design.',
        to: '/team', action: 'Meet the team',
    },
    {
        id: 'phase-1-results', tag: 'Recruitment', date: '26 October 2026', figure: '63',
        title: 'students through to Phase 2',
        desc: 'Out of 92 who sat the Technical Test.',
        to: '/events#technical-test', action: 'About the test',
    },
    {
        id: 'ti-mentorship', tag: 'Mentorship', date: '23 October 2026',
        title: 'Texas Instruments visits our lab',
        image: 'mentorship-2', alt: 'Gautam Iyer with VED members',
        to: '/events#gautam-iyer', action: 'See the visit',
    },
    {
        id: 'analog-course', tag: 'Course', date: 'October 2026',
        title: 'Analog design with CSIR-CEERI',
        art: 'mosfet',
        to: '/events#mos-analog-course', action: 'About the course',
    },
    {
        id: 'renode-2', size: 'wide', tag: 'Workshop', date: '18 September 2026',
        title: 'RISC-V on Renode came back',
        desc: 'Batch 1 filled the lab, so we ran a second one for a new group.',
        image: 'renode2-1', alt: 'Batch 2 workshop participants with the instructor and faculty',
        to: '/events#renode-batch-2', action: 'See the workshop',
    },
    {
        id: 'orientation', size: 'wide', tag: 'Orientation', date: '16 September 2026',
        title: 'A full house at Tech Orientation',
        desc: 'We opened the day at AB5 Auditorium, with a capacitor our own members fabricated.',
        image: 'orientation-2', alt: 'A full auditorium at the technical orientation',
        to: '/events#tech-orientation', action: 'See the event',
    },
    {
        id: 'projects', size: 'wide', tag: 'Projects', date: '15 September 2026',
        title: 'Our projects, out in the open',
        desc: 'We showed our project and research work on posters at Engineers’ Day. Here is what we are working on.',
        image: 'engineers-2', alt: 'VED members holding the project and research posters',
        to: '/projects', action: 'Browse projects',
    },
]

// The tile last clicked, and the browser history entry it was clicked in. Coming back to that
// same entry (closing the event, or the Back button) returns to the tile instead of the top.
let lastVisit = null
const historyEntry = () => window.history.state?.idx

function Tile({ item }) {
    const ref = useRef(null)
    const [seen, setSeen] = useState(false)

    useEffect(() => {
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { setSeen(true); io.disconnect() }
        }, { rootMargin: '0px 0px -8% 0px' })
        io.observe(ref.current)
        return () => io.disconnect()
    }, [])

    const hasMedia = item.image || item.art
    return (
        <li ref={ref} className={`${styles.cell} ${styles[item.size] || ''} ${seen ? styles.isIn : ''}`}>
            <Link
                to={item.to}
                state={{ from: 'announcements' }}
                id={`news-${item.id}`}
                onClick={() => { lastVisit = { id: item.id, entry: historyEntry() } }}
                className={`${styles.tile} ${hasMedia ? '' : styles.textTile}`}
            >
                {hasMedia && (
                    <div className={styles.media}>
                        {item.image ? (
                            <img
                                src={`/events/${item.image}-sm.webp`}
                                srcSet={`/events/${item.image}-sm.webp 900w, /events/${item.image}.webp 1600w`}
                                sizes={item.size === 'lead' ? '(max-width: 640px) 92vw, 680px' : '(max-width: 640px) 92vw, 360px'}
                                width="900" height="600" alt={item.alt}
                                loading={item.size === 'lead' ? 'eager' : 'lazy'} decoding="async"
                            />
                        ) : <MosfetFigure />}
                    </div>
                )}
                <div className={styles.text}>
                    <p className={styles.meta}><span>{item.tag}</span><span>{item.date}</span></p>
                    <h2 className={styles.title}>
                        {item.figure && <span className={styles.figure}>{item.figure} </span>}
                        {item.title}
                    </h2>
                    {item.desc && <p className={styles.desc}>{item.desc}</p>}
                    <span className={styles.action}>{item.action}</span>
                </div>
            </Link>
        </li>
    )
}

export default function Announcements() {
    useLayoutEffect(() => {
        const tile = lastVisit?.entry === historyEntry() && document.getElementById(`news-${lastVisit?.id}`)
        lastVisit = null
        if (!tile) return
        tile.scrollIntoView({ block: 'center' })
        tile.focus({ preventScroll: true })
    }, [])

    return (
        <div className={styles.container}>
            <header className={styles.hero}>
                <h1 className={styles.headline}>
                    We are shaping the <span className={styles.inlineImage} aria-hidden="true" /> future of VLSI.
                </h1>
                <p className={styles.subhead}>
                    Results, new faces and what the club has been up to lately.
                </p>
            </header>
            <ul className={styles.grid}>
                {ANNOUNCEMENTS.map(item => <Tile key={item.id} item={item} />)}
            </ul>
        </div>
    )
}
