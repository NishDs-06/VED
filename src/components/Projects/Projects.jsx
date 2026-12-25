import { useEffect, useRef, useState } from 'react'
import { WINGS } from './projects_data'
import styles from './Projects.module.css'

function Figure({ project, ...props }) {
    return (
        <img
            src={`/projects/${project.id}-sm.webp`}
            srcSet={`/projects/${project.id}-sm.webp 900w, /projects/${project.id}.webp 1600w`}
            sizes="(max-width: 900px) 92vw, 720px"
            width="900" height="600"
            loading="lazy" decoding="async"
            {...props}
        />
    )
}

function Wing({ wing }) {
    const [active, setActive] = useState(0)
    const listRef = useRef(null)

    // The project crossing the middle of the screen is the one shown in the pinned figure
    useEffect(() => {
        const items = [...listRef.current.children]
        const io = new IntersectionObserver(entries => {
            const hit = entries.find(e => e.isIntersecting)
            if (hit) setActive(items.indexOf(hit.target))
        }, { rootMargin: '-50% 0px -50% 0px' })
        items.forEach(item => io.observe(item))
        return () => io.disconnect()
    }, [])

    return (
        <section className={styles.wing} aria-labelledby={`wing-${wing.id}`}>
            <header className={styles.wingHead}>
                <h2 id={`wing-${wing.id}`} className={styles.wingTitle}>{wing.title}</h2>
                <p className={styles.wingIntro}>{wing.intro}</p>
            </header>
            <div className={styles.columns}>
                {/* Desktop only. Smaller screens show each picture inside its project instead */}
                <div className={styles.stage}>
                    {wing.projects.map((p, i) => (
                        <Figure key={p.id} project={p} alt={p.alt} className={i === active ? styles.shown : ''} />
                    ))}
                </div>
                <ol className={styles.list} ref={listRef}>
                    {wing.projects.map((p, i) => (
                        <li key={p.id} id={p.id} className={`${styles.project} ${i === active ? styles.isActive : ''}`}>
                            <div className={styles.inlineFigure}><Figure project={p} alt={p.alt} /></div>
                            <h3 className={styles.name}>{p.name}</h3>
                            <p className={styles.about}>{p.about}</p>
                            <dl className={styles.facts}>
                                {[['Lead', p.lead], ['Status', p.status], ['Team', p.team], ['Tools', p.tools?.join(', ')]]
                                    .filter(([, value]) => value)
                                    .map(([label, value]) => (
                                        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                                    ))}
                            </dl>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

export default function Projects() {
    return (
        <div className={styles.section} id="projects">
            <header className={styles.landing}>
                <p className={styles.eyebrow}>VED · MIT Bangalore · 2026</p>
                <h1 className={styles.title}>
                    <span className={styles.titleLine}><span>Projects</span></span>{' '}
                    <span className={styles.titleLine}><span>&amp; Research</span></span>
                </h1>
            </header>
            {WINGS.map(wing => <Wing key={wing.id} wing={wing} />)}
        </div>
    )
}
