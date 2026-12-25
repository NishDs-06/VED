import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { EVENTS } from './events_data'
import MosfetFigure from './MosfetFigure'
import styles from './Events.module.css'

const SHEET_EASE = 'cubic-bezier(0.32, 0.72, 0, 1)'
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const FEATURED = EVENTS.find(e => e.featured)
const MONTHS = EVENTS.filter(e => e !== FEATURED).reduce((groups, event) => {
    const last = groups[groups.length - 1]
    if (last?.month === event.month) last.events.push(event)
    else groups.push({ month: event.month, events: [event] })
    return groups
}, [])
// Order used by previous/next in the sheet: same as reading order on the page
const ORDER = [FEATURED, ...MONTHS.flatMap(g => g.events)].filter(Boolean)

function Cover({ event, eager }) {
    if (!event.photos.length) return <MosfetFigure />
    const [name, alt] = event.photos[0]
    return (
        <img
            src={`/events/${name}-sm.webp`}
            srcSet={`/events/${name}-sm.webp 900w, /events/${name}.webp 1600w`}
            sizes={event.wide || event.featured ? '(max-width: 900px) 92vw, 720px' : '(max-width: 900px) 92vw, 460px'}
            width="900" height="600" alt={alt}
            loading={eager ? 'eager' : 'lazy'} decoding="async" draggable="false"
        />
    )
}

/* Marks an element as seen once, so CSS can run its entrance */
function useSeen() {
    const ref = useRef(null)
    const [seen, setSeen] = useState(false)
    useEffect(() => {
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { setSeen(true); io.disconnect() }
        }, { rootMargin: '0px 0px -12% 0px' })
        io.observe(ref.current)
        return () => io.disconnect()
    }, [])
    return [ref, seen]
}

function EventCard({ event, isOpen, onOpen, registerFrame, headingLevel: Heading = 'h3' }) {
    const [ref, seen] = useSeen()
    const layout = event.featured ? styles.featured : event.wide ? styles.wide : ''
    return (
        <article ref={ref} className={`${styles.card} ${layout} ${seen ? styles.isIn : ''}`}>
            <div className={styles.reveal}>
                <div className={`${styles.frame} ${isOpen ? styles.frameHidden : ''}`} ref={el => registerFrame(event.id, el)}>
                    <Cover event={event} eager={event.featured} />
                </div>
            </div>
            <div className={styles.cardText}>
                <p className={styles.meta}><span>{event.date}</span><span>{event.type}</span></p>
                <Heading className={styles.cardTitle}>
                    {/* The button covers the whole card, so the photo is clickable too */}
                    <button type="button" id={`event-${event.id}`} aria-haspopup="dialog" onClick={() => onOpen(event.id)}>{event.title}</button>
                </Heading>
                <p className={styles.summary}>{event.summary}</p>
                {event.stats && (
                    <dl className={styles.stats}>
                        {event.stats.map(([value, label]) => (
                            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                        ))}
                    </dl>
                )}
            </div>
        </article>
    )
}

/* ── Event sheet ───────────────────────────────────────────────
 * Native <dialog>: focus stays inside and the page behind is inert.
 * The cover photo flies from its card and back (transform only); every
 * photo is 3:2, so the flight never distorts it.
 */
function EventSheet({ event, getFrame, onStep, onClosed, onLeave }) {
    const dialogRef = useRef(null)
    const backdropRef = useRef(null)
    const surfaceRef = useRef(null)
    const mediaRef = useRef(null)
    const infoRef = useRef(null)
    const bodyRef = useRef(null)
    const closeRef = useRef(null)
    const sheetRef = useRef(null)
    const closing = useRef(false)
    const [photo, setPhoto] = useState(0)

    const flight = frame => {
        const from = frame.getBoundingClientRect()
        const to = mediaRef.current.getBoundingClientRect()
        return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`
    }
    const onScreen = frame => {
        const r = frame?.getBoundingClientRect()
        return !!r && r.bottom > 0 && r.top < window.innerHeight
    }

    useLayoutEffect(() => {
        const dialog = dialogRef.current
        const html = document.documentElement
        window.dispatchEvent(new Event('ved:popup:open'))
        html.style.overflow = 'hidden'
        dialog.showModal()
        closeRef.current.focus({ preventScroll: true })

        const frame = getFrame(event.id)
        const still = reduceMotion() || !onScreen(frame)
        const rise = still ? 'none' : 'translateY(12px)'
        backdropRef.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' })
        surfaceRef.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' })
        infoRef.current.animate([{ opacity: 0, transform: rise }, { opacity: 1, transform: 'none' }],
            { duration: 380, delay: still ? 0 : 90, easing: SHEET_EASE, fill: 'backwards' })
        if (!still) mediaRef.current.animate([{ transform: flight(frame) }, { transform: 'none' }], { duration: 480, easing: SHEET_EASE })

        return () => {
            html.style.overflow = ''
            window.dispatchEvent(new Event('ved:popup:close'))
        }
        // Runs once per open; moving between events swaps content in place
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useLayoutEffect(() => {
        setPhoto(0)
        bodyRef.current.scrollTop = 0
        sheetRef.current.scrollTop = 0
    }, [event.id])

    const close = () => {
        if (closing.current) return
        closing.current = true
        if (onLeave) {
            // Going back to the previous page: cover this one in black and let the page change take over
            const fade = { duration: 200, easing: 'ease-out', fill: 'forwards' }
            backdropRef.current.animate([{ backgroundColor: 'rgba(0, 0, 0, 0.82)' }, { backgroundColor: '#000' }], fade)
            sheetRef.current.animate([{ opacity: 1 }, { opacity: 0 }], fade)
            onLeave()
            return
        }
        const frame = getFrame(event.id)
        const out = duration => ({ duration, easing: 'ease-out', fill: 'forwards' })
        backdropRef.current.animate([{ opacity: 1 }, { opacity: 0 }], out(240))
        surfaceRef.current.animate([{ opacity: 1 }, { opacity: 0 }], out(160))
        infoRef.current.animate([{ opacity: 1 }, { opacity: 0 }], out(120))
        // Only the cover matches the card, so other photos fade instead of flying
        const flies = photo === 0 && onScreen(frame) && !reduceMotion()
        const last = flies
            ? mediaRef.current.animate([{ transform: 'none' }, { transform: flight(frame) }], { duration: 300, easing: SHEET_EASE, fill: 'forwards' })
            : mediaRef.current.animate([{ opacity: 1 }, { opacity: 0 }], out(180))
        last.finished.then(() => {
            dialogRef.current?.close()
            onClosed(event.id)
        })
    }

    // Kept in a ref so the listeners below always see the current event and photo
    const actions = useRef({})
    actions.current = {
        close,
        photo: dir => event.photos.length > 1 && setPhoto(p => (p + dir + event.photos.length) % event.photos.length),
    }
    useEffect(() => {
        const dialog = dialogRef.current
        const onCancel = e => { e.preventDefault(); actions.current.close() }
        const onKey = e => {
            if (e.key === 'Escape') { e.preventDefault(); actions.current.close() }
            else if (e.key === 'ArrowRight') actions.current.photo(1)
            else if (e.key === 'ArrowLeft') actions.current.photo(-1)
        }
        dialog.addEventListener('cancel', onCancel)
        dialog.addEventListener('keydown', onKey)
        return () => {
            dialog.removeEventListener('cancel', onCancel)
            dialog.removeEventListener('keydown', onKey)
        }
    }, [])

    const at = ORDER.indexOf(event)
    const next = ORDER[(at + 1) % ORDER.length]
    const current = event.photos[photo] || event.photos[0]

    return (
        <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="event-sheet-title">
            <div className={styles.backdrop} ref={backdropRef} onClick={close} />
            <div className={styles.sheet} ref={sheetRef} data-lenis-prevent>
                <div className={styles.surface} ref={surfaceRef} />
                <div className={styles.media}>
                    <div className={styles.mediaMain} ref={mediaRef} style={current && { backgroundImage: `url(/events/${current[0]}-sm.webp)` }}>
                        {current
                            ? <img key={current[0]} src={`/events/${current[0]}.webp`} width="1600" height="1067" alt={current[1]} decoding="async" />
                            : <MosfetFigure />}
                    </div>
                    {event.photos.length > 1 && (
                        <div className={styles.thumbs}>
                            {event.photos.map(([name], i) => (
                                <button key={name} type="button" onClick={() => setPhoto(i)} aria-label={`Photo ${i + 1} of ${event.photos.length}`} aria-current={i === photo}>
                                    <img src={`/events/${name}-sm.webp`} width="90" height="60" alt="" decoding="async" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                <div className={styles.info} ref={infoRef}>
                    <div key={event.id} className={styles.infoBody} ref={bodyRef}>
                        <p className={styles.meta}><span>{event.date}</span><span>{event.type}</span></p>
                        <h2 className={styles.sheetTitle} id="event-sheet-title">{event.title}</h2>
                        {event.about.map(p => <p key={p} className={styles.about}>{p}</p>)}
                        <dl className={styles.facts}>
                            {event.facts.map(([label, value]) => (
                                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                            ))}
                        </dl>
                    </div>
                    <button type="button" className={styles.next} onClick={() => onStep(next.id)}>
                        <span>Next event</span>
                        <span>{next.title}</span>
                    </button>
                </div>
                <button type="button" className={styles.close} ref={closeRef} onClick={close} aria-label="Close">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                </button>
            </div>
        </dialog>
    )
}

export default function Events() {
    const [openId, setOpenId] = useState(null)
    const frames = useRef(new Map())
    const registerFrame = useCallback((id, el) => {
        if (el) frames.current.set(id, el)
        else frames.current.delete(id)
    }, [])
    const getFrame = useCallback(id => frames.current.get(id), [])
    const open = ORDER.find(e => e.id === openId)
    const navigate = useNavigate()
    // Set when an announcement linked here: closing the event then returns to that announcement
    const [cameFromNews] = useState(() => window.history.state?.usr?.from === 'announcements')

    // /events#<id> opens that event, e.g. from a link on the Announcements page
    useEffect(() => {
        const id = window.location.hash.slice(1)
        if (!ORDER.some(e => e.id === id)) return
        const raf = requestAnimationFrame(() => {
            frames.current.get(id)?.scrollIntoView({ block: 'center' })
            setOpenId(id)
        })
        return () => cancelAnimationFrame(raf)
    }, [])
    const cardProps = event => ({ event, isOpen: openId === event.id, onOpen: setOpenId, registerFrame })

    return (
        <section className={styles.section} id="events">
            <header className={styles.landing}>
                <p className={styles.eyebrow}>VED · MIT Bangalore · 2026</p>
                <h1 className={styles.title}>
                    <span className={styles.titleLine}><span>Our</span></span>{' '}
                    <span className={styles.titleLine}><span>Events</span></span>
                </h1>
            </header>

            {FEATURED && <EventCard {...cardProps(FEATURED)} headingLevel="h2" />}

            {MONTHS.map(({ month, events }) => (
                <section key={month} className={styles.month} aria-labelledby={`month-${month}`}>
                    <h2 className={styles.monthName} id={`month-${month}`}>{month}</h2>
                    <div className={styles.monthGrid}>
                        {events.map(event => <EventCard key={event.id} {...cardProps(event)} />)}
                    </div>
                </section>
            ))}

            {open && createPortal(
                <EventSheet
                    event={open}
                    getFrame={getFrame}
                    onStep={setOpenId}
                    onLeave={cameFromNews ? () => navigate(-1) : undefined}
                    onClosed={id => {
                        setOpenId(null)
                        // Drop the #id so a refresh does not reopen the event
                        if (window.location.hash) window.history.replaceState(window.history.state, '', window.location.pathname)
                        document.getElementById(`event-${id}`)?.focus({ preventScroll: true })
                    }}
                />,
                document.body
            )}
        </section>
    )
}
