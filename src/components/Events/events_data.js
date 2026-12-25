/*
 * Event data, newest first. To add an event, copy an object and edit it.
 *
 * month      Group heading on the page ("October"). Keep events of a month together.
 * date       Shown as written, so include the year.
 * photos     Files in /public/events: `<name>.webp` (max 1600px) and `<name>-sm.webp`
 *            (900px, used on the cards). All are 3:2. The first one is the cover.
 * wide       true makes the card span the full row. Two normal cards sit side by side.
 * featured   true shows the event at the top of the page instead of in its month.
 * facts      [label, value] pairs. stats: [number, label] pairs.
 */
export const EVENTS = [
    {
        id: 'low-power-silicon',
        month: 'October', date: '28 October 2026', type: 'Tech talk',
        title: 'Low Power Silicon Design',
        summary: 'An ASIC power engineer from Google on where the watts go in a chip, and how to get them back.',
        about: [
            'Shubham Sonawane, ASIC Power Engineer at Google and formerly at AMD, walked students through RTL power analysis, optimisation and SoC verification, and how the three connect across the chip design flow.',
            'Much of the session ran on questions students had sent in beforehand: the overhead of clock and power gating, learning SystemVerilog and UVM, choosing a VLSI specialisation, and what generative AI changes for the field.',
        ],
        facts: [['Speaker', 'Shubham Sonawane, Google'], ['Venue', 'AB5 103, MIT Bengaluru'], ['Registered', '90 people across two schools']],
        photos: [
            ['lowpower-1', 'Students listening to the talk in a tiered lecture hall'],
            ['lowpower-2', 'Shubham Sonawane speaking at the podium'],
            ['lowpower-3', 'Students talking with the speaker in the corridor afterwards'],
            ['lowpower-4', 'The audience seen from the stage'],
        ],
        wide: true,
    },
    {
        id: 'technical-test',
        month: 'October', date: '26 October 2026', type: 'Recruitment',
        title: 'VED Technical Test, Phase 1',
        summary: 'The first round for students joining the Project Wing and Research Wing.',
        about: [
            'Students from first, second and third year sat a written screening test covering digital electronics, analog circuits, semiconductor devices, electrical circuits and VLSI fabrication.',
            'Everyone got the same starting point: a 29-page booklet the club put together for revision. 63 students moved on to Phase 2.',
        ],
        facts: [['Venue', 'MIT Bengaluru'], ['Sat the test', '92 students'], ['Shortlisted', '63 students']],
        photos: [
            ['techtest-1', 'Students writing the technical test in a classroom'],
            ['techtest-2', 'A wider view of the test in progress'],
        ],
    },
    {
        id: 'gautam-iyer',
        month: 'October', date: '23 October 2026', type: 'Mentorship',
        title: 'Mentorship with Gautam Iyer',
        summary: 'Career advice from Texas Instruments, then a tour of our own lab.',
        about: [
            'Gautam Iyer heads Systems and Applications Engineering at Texas Instruments and is an alumnus of MIT Manipal. He spoke about choosing an engineering path, the skills that matter early on, and what industry expects.',
            'VED members then helped show him around the Senex Lab, including its Synopsys design tools and current research. The programme was organised by the Office of Alumni Relations.',
        ],
        facts: [['Mentor', 'Gautam Iyer, Texas Instruments'], ['Venue', 'AB5 108 and Senex Lab'], ['Organiser', 'Office of Alumni Relations']],
        photos: [
            ['mentorship-1', 'VED members in discussion with Gautam Iyer in the lab'],
            ['mentorship-2', 'Gautam Iyer with VED members'],
            ['mentorship-3', 'Members explaining their work during the lab visit'],
        ],
    },
    {
        id: 'mos-analog-course',
        month: 'October', date: 'From October 2026', type: 'Course',
        title: 'MOS Transistors and Analog Circuits',
        summary: 'A hybrid certification course with CSIR-CEERI Pilani, from a single transistor to a two-stage op-amp.',
        about: [
            'The course starts with device behaviour and CMOS fabrication, then builds up through single-stage amplifiers, current mirrors, biasing and differential amplifiers to two-stage operational amplifiers.',
            'Theory runs online. Lab work is in person on Cadence tools: schematic entry, DC, AC and transient analysis, transistor characterisation and layout.',
        ],
        facts: [['Partner', 'CSIR-CEERI Pilani'], ['Format', '42 lectures, 12 lab experiments'], ['Registered', '50 students']],
        photos: [],
        wide: true,
    },
    {
        id: 'powernext-ai',
        month: 'October', date: '10 and 11 October 2026', type: 'Hackathon',
        title: 'PowerNext AI 2026',
        summary: 'Our biggest event yet. Teams from across Karnataka spent 24 hours building AI for the power grid, judged by the scientists who set the problems.',
        about: [
            'VED organised PowerNext AI with the Central Power Research Institute (CPRI), part of the Ministry of Power. After an online screening round, shortlisted teams had three weeks to develop their approach before a 24-hour finale on campus.',
            'The three tracks were real CPRI problems: tuning impulse generators for 400 kV insulator tests, a digital twin of a distribution transformer, and automated test reports.',
            'ADAAPT and Cyber Siege from MIT Bengaluru won tracks one and three. VISION from Dayananda Sagar College of Engineering won track two.',
        ],
        facts: [['Partner', 'Central Power Research Institute'], ['Venue', 'MIT Bengaluru'], ['Format', '24-hour finale, three tracks']],
        stats: [['563', 'teams registered'], ['250', 'screening entries'], ['27', 'teams shortlisted'], ['₹3 lakh', 'in prizes']],
        photos: [
            ['powernext-1', 'Participants, organisers, faculty and CPRI delegates in the auditorium'],
            ['powernext-2', 'The formal launch of PowerNext AI on stage'],
            ['powernext-3', 'Teams and judges after the closing ceremony'],
            ['powernext-4', 'A team presenting its solution to the judges'],
        ],
        featured: true,
    },
    {
        id: 'renode-batch-2',
        month: 'September', date: '18 September 2026', type: 'Workshop',
        title: 'RISC-V on Renode, Batch 2',
        summary: 'The first batch filled the lab, so we ran it again.',
        about: [
            'Pragnajit Datta Roy of Tenstorrent returned to teach RISC-V development on virtual hardware. Splitting the workshop into two batches meant a new group could take part without losing hands-on time.',
            'Participants loaded firmware, worked with UART, GPIO, timers and interrupts, and debugged complete systems in Renode with no physical board.',
        ],
        facts: [['Instructor', 'Pragnajit Datta Roy, Tenstorrent'], ['Venue', 'MIT Bengaluru'], ['Registered', '51 students']],
        photos: [
            ['renode2-1', 'Batch 2 participants with the instructor and faculty'],
            ['renode2-2', 'Thanking the instructor after the workshop'],
        ],
    },
    {
        id: 'tech-orientation',
        month: 'September', date: '16 September 2026', type: 'Orientation',
        title: 'Technical Orientation 2026-27',
        summary: 'First slot of the day, a full auditorium, and a capacitor we made ourselves.',
        about: [
            'VED opened the institute’s technical club orientation. Raagmanas Madhukar and Akshansh Alawa introduced the club, its Project and Research Wings, and what members work on.',
            'They brought a MOS capacitor that members had fabricated during training at CMTI, so new students could see an actual device and not just slides.',
        ],
        facts: [['Venue', 'AB5 Auditorium'], ['Speakers', 'Raagmanas Madhukar, Akshansh Alawa'], ['On display', 'MOSCAP made at CMTI']],
        photos: [
            ['orientation-1', 'VED presenting on stage in front of the club logo'],
            ['orientation-2', 'A full auditorium during the orientation'],
            ['orientation-3', 'Students at the VED stall'],
            ['orientation-4', 'The crowd around the club stalls'],
        ],
    },
    {
        id: 'engineers-day',
        month: 'September', date: '15 September 2026', type: 'Exhibition',
        title: 'Engineers’ Day',
        summary: 'Two demos you could play with, and two posters on what we are building next.',
        about: [
            'One exhibit was a particle simulation that visitors controlled by moving in front of a webcam. The other was a cruise-control rig: turn the knob, watch the car speed up, and see it settle in behind the vehicle ahead.',
            'Alongside them, posters covered the club’s technical and research projects, from chip forensics and hardware security to self-calibrating ring oscillators.',
        ],
        facts: [['Venue', 'MIT Bengaluru'], ['Exhibits', 'Particle simulation, cruise control'], ['Posters', 'Technical and research projects']],
        photos: [
            ['engineers-1', 'Faculty and students visiting the VED stall'],
            ['engineers-2', 'VED members holding the project posters'],
            ['engineers-3', 'Members presenting at the stall'],
            ['engineers-4', 'The demo table with laptops and electronics'],
        ],
        wide: true,
    },
    {
        id: 'renode-batch-1',
        month: 'August', date: '8 August 2026', type: 'Workshop',
        title: 'RISC-V on Renode, Batch 1',
        summary: 'Booting Linux on a RISC-V chip without having the chip.',
        about: [
            'Pragnajit Datta Roy, Functional Simulator Architect at Tenstorrent, introduced students to building and testing systems in emulation before any silicon exists.',
            'The labs went from bare-metal firmware to booting Linux on a virtual SiFive board, writing a custom timer peripheral in C#, and running automated tests. It was held with the Schools of Electrical and Computer Engineering.',
        ],
        facts: [['Instructor', 'Pragnajit Datta Roy, Tenstorrent'], ['Venue', 'MIT Bengaluru'], ['Registered', '100 students']],
        photos: [
            ['renode1-1', 'The workshop in progress in the computer lab'],
            ['renode1-2', 'Pragnajit Datta Roy explaining a slide'],
            ['renode1-3', 'The instructor with faculty and VED members'],
            ['renode1-4', 'Batch 1 participants'],
        ],
    },
    {
        id: 'nthu-taiwan',
        month: 'August', date: '7 August 2026', type: 'Delegation',
        title: 'Meeting National Tsing Hua University',
        summary: 'Our student delegation sat down with one of Taiwan’s leading universities.',
        about: [
            'VED represented MIT Bengaluru’s student semiconductor community in a meeting with National Tsing Hua University, Taiwan.',
            'Members presented the club’s work across the chip development flow. The discussion covered VLSI design, fabrication, embedded systems and microelectronics research, and how the two institutions could work together.',
        ],
        facts: [['Guests', 'National Tsing Hua University'], ['Venue', 'Board Room, MIT Bengaluru']],
        photos: [
            ['nthu-1', 'VED members with faculty and the visiting delegation'],
            ['nthu-2', 'A presentation on academic exchange between India and Taiwan'],
            ['nthu-3', 'Students and visitors around the board room table'],
        ],
    },
    {
        id: 'cmti-fabrication',
        month: 'April', date: '21 to 24 April 2026', type: 'Training',
        title: 'CMTI Fabrication Training',
        summary: 'Four days in a Class 100 cleanroom. Twenty students took a MOS capacitor from bare wafer to finished device.',
        about: [
            'Twenty B.Tech VLSI students fabricated a MOS capacitor at the Sensor Technology Development Centre, part of the Central Manufacturing Technology Institute in Bengaluru.',
            'They took it through every stage: wafer cleaning, photolithography, electron beam evaporation, wet etching, electrical characterisation and dicing.',
        ],
        facts: [['Host', 'STDC, CMTI Bengaluru'], ['Took part', '20 students'], ['Made', 'MOS capacitor (MOSCAP)']],
        photos: [
            ['cmti-1', 'Students in cleanroom suits under amber lithography light'],
            ['cmti-2', 'The full group in cleanroom suits'],
        ],
        wide: true,
    },
    {
        id: 'inauguration',
        month: 'March', date: '2 March 2026', type: 'Conclave',
        title: 'Semiconductor Conclave and VED Inauguration',
        summary: 'Where the club began.',
        about: [
            'The MITBLR Semiconductor Industry Academia Conclave brought people from industry and academia to campus to talk about chip design, fabrication, embedded systems and careers in the field.',
            'VED was officially inaugurated the same day, as a student community for hands-on semiconductor and embedded work.',
        ],
        facts: [['Venue', 'Main Auditorium, MIT Bengaluru'], ['Host', 'School of Electrical Engineering']],
        photos: [
            ['inauguration-1', 'The founding VED team with faculty on stage'],
            ['inauguration-2', 'Guests at the inauguration'],
            ['inauguration-3', 'The audience at the conclave'],
            ['inauguration-4', 'A talk on testing silicon'],
        ],
        wide: true,
    },
]
