import styles from './Events.module.css'

/* Cross-section of an NMOS transistor. Stands in for a photo on the analog course. */
export default function MosfetFigure() {
    return (
        <svg className={styles.figure} viewBox="0 0 600 400" role="img" aria-label="Cross-section of an NMOS transistor: source, gate and drain on a p-type substrate">
            <rect width="600" height="400" fill="#0b0b0d" />
            <g fill="none" stroke="#fff" strokeWidth="1.5">
                <path d="M90 200H510V330H90Z" strokeOpacity=".45" />
                <path d="M130 200H240V232Q240 252 220 252H150Q130 252 130 232Z" fill="#fff" fillOpacity=".12" />
                <path d="M360 200H470V232Q470 252 450 252H380Q360 252 360 232Z" fill="#fff" fillOpacity=".12" />
                <path d="M225 188H375V200H225Z" fill="#fff" fillOpacity=".3" />
                <path d="M225 152H375V188H225Z" fill="#fff" fillOpacity=".85" />
                <path d="M160 178H205V200H160ZM395 178H440V200H395Z" fill="#fff" fillOpacity=".5" />
                <path d="M182 178V108M300 152V108M418 178V108M300 330V356" />
            </g>
            <path d="M240 207H360" stroke="#fff" strokeWidth="3" strokeDasharray="3 7" strokeLinecap="round" />
            <g fill="#fff" fontFamily="'DM Mono', monospace" fontSize="17" textAnchor="middle">
                <text x="182" y="94">S</text><text x="300" y="94">G</text><text x="418" y="94">D</text><text x="300" y="376">B</text>
                <text x="185" y="233">n+</text><text x="415" y="233">n+</text>
                <text x="300" y="298" fillOpacity=".7">p-substrate</text>
            </g>
        </svg>
    )
}
