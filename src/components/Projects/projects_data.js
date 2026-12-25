/*
 * Everything on the Projects & Research page.
 *
 * WINGS     Each wing is a section with its own list of projects.
 * id        Also the picture name: /public/projects/<id>.webp (1600x1067) and <id>-sm.webp (900x600)
 * alt       What the picture shows, for people using a screen reader
 * status, team, lead, tools   Leave any of them out and the row disappears
 */
export const WINGS = [
    {
        id: 'technical',
        title: 'Technical Projects',
        intro: 'Hardware we design, build and program ourselves.',
        projects: [
            {
                id: 'chipdna-x',
                name: 'ChipDNA-X: Semiconductor Forensics',
                about: 'An embedded platform that measures the current, voltage, power and temperature signatures of a chip. Together they form a repeatable electrical fingerprint that gives away counterfeit, recycled or tampered parts.',
                lead: 'Jeevan Thanu',
                status: 'Recruiting soon',
                team: '5 members',
                tools: ['STM32', 'ESP32', 'ADS1115', 'PCB design', 'Embedded firmware'],
                alt: 'A chip under test in a socket, connected to STM32 and ESP32 boards that read its current, voltage, power and temperature',
            },
            {
                id: 'cleanroom-twin',
                name: 'Cleanroom Digital Twin',
                about: 'A digital twin for semiconductor cleanrooms. Live sensor data and machine learning track the conditions inside the room and flag anomalies as they appear.',
                lead: 'Jeevan Thanu',
                alt: 'Air passing through a fan, two filters and a cleanroom chamber, with sensors feeding a digital twin that flags an anomaly',
            },
            {
                id: 'puf-credential',
                name: 'PUF-Anchored Secure Document Issuance',
                about: 'A hardware-rooted way to issue and verify degree certificates. An SRAM PUF on an FPGA generates the issuer’s key, which signs each certificate. A blockchain holds the public key, credential hash and revocation status, so anyone can check a document.',
                lead: 'Akhil George Kurian',
                status: 'Recruiting soon',
                team: '8 members',
                tools: ['Vivado', 'SystemVerilog', 'SRAM PUF', 'ECDSA', 'Blockchain', 'Python'],
                alt: 'An FPGA deriving a device-unique key that signs a credential, which is recorded on a blockchain and can be verified by anyone',
            },
            {
                id: 'fpga-rfid',
                name: 'FPGA Multi-Factor Asset Authentication',
                about: 'An authentication system that catches cloned RFID and NFC tags on industrial assets. It combines RF fingerprinting with phase-based proximity checks on an FPGA, to resist cloning, emulation and relay attacks.',
                lead: 'Akhil George Kurian',
                status: 'Recruiting soon',
                team: '5 members',
                tools: ['Nexys A7', 'SystemVerilog', 'PN532', 'MATLAB', 'GNU Radio'],
                alt: 'An RFID-tagged industrial asset whose RF fingerprint, phase and signal quality are checked by an FPGA',
            },
        ],
    },
    {
        id: 'research',
        title: 'Research',
        intro: 'Questions about devices and circuits that we want to answer properly.',
        projects: [
            {
                id: 'rdf-bti-cmos',
                name: 'RDF and BTI Effects on Nanoscale CMOS',
                about: 'A TCAD study of how random dopant fluctuation (RDF) and bias temperature instability (BTI) together degrade threshold voltage and long-term reliability in nanoscale transistors.',
                lead: 'Sharadhi CP',
                status: 'Literature review',
                team: '3–4 members',
                tools: ['TCAD'],
                alt: 'Cross-section of a transistor with a close-up of randomly placed dopant atoms in its channel',
            },
            {
                id: 'sar-adc-comparator',
                name: 'Dynamic Latch Comparator for SAR ADC',
                about: 'Designing a fast, low-power dynamic latch comparator, the part of a SAR ADC that makes each decision. We are studying its offset, kickback noise and behaviour at low supply voltages.',
                lead: 'Sharadhi CP',
                status: 'Literature review',
                team: '3–4 members',
                tools: ['Cadence'],
                alt: 'A dynamic latch comparator circuit with two inputs and one output',
            },
            {
                id: 'self-heating-ro',
                name: 'Self-Heating in CMOS Ring Oscillators',
                about: 'Investigating how self-heating in scaled devices shifts the frequency and stability of ring oscillators, linking thermal models of a single device in TCAD to circuit behaviour in Cadence.',
                lead: 'Sharadhi CP',
                status: 'Literature review',
                team: '3–4 members',
                tools: ['TCAD', 'Cadence'],
                alt: 'A ring oscillator with one inverter glowing hot, next to a frequency drift curve and a heat map',
            },
            {
                id: 'self-cal-ro',
                name: 'Self-Calibrating CMOS Ring Oscillator',
                about: 'A ring oscillator with on-chip calibration that compensates for changes in process, voltage and temperature (PVT), to hold a stable output frequency.',
                lead: 'Sharadhi CP',
                status: 'Literature review',
                team: '3–4 members',
                tools: ['Cadence'],
                alt: 'Three inverters in a loop, adjusted by a calibration controller',
            },
        ],
    },
]
