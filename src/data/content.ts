export type ProjectFilter = 'Embedded' | 'IoT' | 'Firmware' | 'Hardware'

export type Project = {
  id: string
  number: string
  title: string
  category: string
  description: string
  technologies: string[]
  status: 'Completed' | 'In Progress' | 'Planned'
  filters: ProjectFilter[]
  problem: string
  approach: string
  hardware: string[]
  software: string[]
  challenges: string[]
  future: string
  outcome: string
  github?: string
}

export const navItems = [
  { label: 'Work', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
]

export const socialLinks = {
  github: 'https://github.com/Mr-Manish-Pal',
  linkedin: 'https://www.linkedin.com/in/manish-pal-b34928438/',
  email: 'palmanish1463@gmail.com',
  phone: '8439923487',
  resume: '/resume/Manish_Pal_Resume.pdf',
  resumeAvailable: true,
}

export const profile = {
  name: 'Manish Pal',
  role: 'ECE Student · Embedded Systems & Firmware',
  location: 'Meerut, Uttar Pradesh, India',
  about:
    'I study Electronics and Communication Engineering at Dewan VS Group of Engineering & Technology in Meerut. I’m interested in embedded systems because the work connects code to real signals, components, and constraints.',
  aboutMore:
    'I have around three years of hands-on electronics repair experience, followed by a two-month embedded systems internship. I like tracing a fault from the board to the firmware and documenting what I can actually verify.',
  value:
    'Hardware, firmware, and IoT work grounded in real boards and test benches.',
}

export const skills = [
  {
    label: 'Microcontrollers',
    level: 'PLATFORMS',
    items: ['ESP32', 'STM32', 'Arduino', 'Raspberry Pi Pico', 'Raspberry Pi 3 Model A+'],
  },
  {
    label: 'Firmware & languages',
    level: 'EMBEDDED',
    items: ['Embedded C', 'C++', 'GPIO', 'RTOS concepts'],
  },
  {
    label: 'Protocols & tools',
    level: 'INTERFACES',
    items: ['I²C', 'SPI', 'UART', 'Wi-Fi / IoT', 'KiCad'],
  },
  {
    label: 'Hardware & lab equipment',
    level: 'BENCH',
    items: ['PCB fault diagnosis', 'Circuit tracing', 'Soldering', 'Component replacement', 'Multimeter', 'Oscilloscope'],
  },
]

export const projects: Project[] = [
  {
    id: 'nexus-6',
    number: '01',
    title: 'NEXUS-6',
    category: 'Industrial monitoring network',
    description:
      'Six ESP32 client nodes report room sensor data to a host and local dashboard. The system has been demonstrated.',
    technologies: ['ESP32 × 6', 'Wi-Fi', 'Sensors', 'Local dashboard'],
    status: 'Completed',
    filters: ['Embedded', 'IoT', 'Firmware', 'Hardware'],
    problem:
      'Bring sensor readings from six rooms into one place and show their status with low-latency updates.',
    approach:
      'Built six ESP32 client nodes, a host dashboard, and the Wi-Fi communication path between them.',
    hardware: ['ESP32 client nodes', 'ESP32 host', 'Room sensors'],
    software: ['Embedded C / C++', 'Wi-Fi communication', 'Local web dashboard'],
    challenges: [
      'Coordinating multiple clients and keeping room status readable',
      'Testing communication across the complete six-room setup',
    ],
    future: 'Continue validation of response time and node behavior under different network conditions.',
    outcome:
      'Reported 10–50 ms response. Won 3rd place at Savishkar 2026 among about 2,000 teams and 1st prize at the state-level Sewa Sankalp Innovation Challenge 2026.',
  },
  {
    id: 'printerpro', number: '02', title: 'PrinterPro', category: 'Print ordering',
    description: 'A print-service project with an approximately 15-second print start and Razorpay UPI payment.',
    technologies: ['Razorpay', 'UPI', 'Print workflow'], status: 'Completed', filters: ['IoT'],
    problem: 'Make it quicker to start a print job and handle payment through UPI.',
    approach: 'Built the PrinterPro flow around print requests and Razorpay UPI payment.',
    hardware: ['Printer'], software: ['Print service', 'Razorpay UPI'],
    challenges: ['Keeping the payment and print-start steps clear'],
    future: 'Add a public demonstration link when one is available.',
    outcome: 'Print start is approximately 15 seconds; Razorpay UPI is supported.',
  },
  {
    id: 'smart-energy-monitor', number: '03', title: 'Smart Energy Monitor', category: 'Energy monitoring',
    description: 'An individual monitoring system covering voltage, current, power, frequency, and energy units on a 240 V AC supply.',
    technologies: ['ESP32', '240 V AC', 'Energy sensing', 'Dashboard'], status: 'Completed', filters: ['Embedded', 'IoT', 'Firmware', 'Hardware'],
    problem: 'Bring electrical measurements and usage information into a single monitoring experience.',
    approach: 'Built an energy monitor with display, phone dashboard, website, alerts, remote controls, usage summaries, and next-month bill estimates.',
    hardware: ['ESP32', 'Voltage and current sensing', 'Display'], software: ['Embedded C / C++', 'Measurement display', 'Dashboard'],
    challenges: ['Validating measurements and maintaining safe mains-side boundaries'],
    future: 'Publish measurement validation details and a demonstration when available.',
    outcome: 'Won at Technophilia for the smart energy monitoring project.',
  },
  {
    id: 'smart-attendance', number: '04', title: 'Smart Attendance System', category: 'Computer vision / IoT',
    description: 'A working attendance prototype combining an ESP32-CAM, Raspberry Pi, and OpenCV.',
    technologies: ['ESP32-CAM', 'Raspberry Pi', 'OpenCV'], status: 'Completed', filters: ['Embedded', 'IoT', 'Firmware', 'Hardware'],
    problem: 'Prototype an attendance workflow using a camera and local computer vision.',
    approach: 'Developed a working prototype around ESP32-CAM capture and Raspberry Pi processing with OpenCV.',
    hardware: ['ESP32-CAM', 'Raspberry Pi'], software: ['OpenCV', 'Image processing'],
    challenges: ['Connecting capture and processing in a usable prototype'],
    future: 'Document recognition and deployment limits before describing it as a production system.',
    outcome: 'Working prototype; not presented as a production deployment.',
  },
  {
    id: 'smart-garbage', number: '05', title: 'Smart Garbage Management System', category: 'IoT concept',
    description: 'A project entry for a smart garbage management system; implementation details are still being documented.',
    technologies: ['IoT', 'Embedded systems'], status: 'Planned', filters: ['Embedded', 'IoT', 'Firmware'],
    problem: 'Explore an embedded approach to garbage management.',
    approach: 'Project scope and prototype details are being collected.',
    hardware: ['To be documented'], software: ['To be documented'],
    challenges: ['Confirming the actual prototype scope and components'],
    future: 'Add verified hardware, firmware, and results when available.',
    outcome: 'Details not yet documented.',
  },
  {
    id: 'nexus-cloud', number: '06', title: 'NEXUS Cloud', category: 'Connected monitoring',
    description: 'An in-progress cloud extension of the NEXUS monitoring work.',
    technologies: ['ESP32', 'IoT', 'Cloud'], status: 'In Progress', filters: ['Embedded', 'IoT', 'Firmware', 'Hardware'],
    problem: 'Extend monitoring beyond the local dashboard.',
    approach: 'Cloud integration is in progress; implementation and service details are not yet published.',
    hardware: ['ESP32 nodes'], software: ['Cloud connectivity'],
    challenges: ['Reliable device-to-cloud communication'],
    future: 'Document the service, data flow, and validation results as the work develops.',
    outcome: 'In progress.',
  },
  {
    id: 'iot-server', number: '07', title: 'IoT Server', category: 'Connected systems',
    description: 'An IoT server project recognized with first prize at district level.',
    technologies: ['IoT', 'Server'], status: 'Completed', filters: ['Embedded', 'IoT', 'Firmware'],
    problem: 'Connect IoT devices to a server-side system.',
    approach: 'Developed an IoT server project; the specific architecture is not yet documented here.',
    hardware: ['IoT devices'], software: ['IoT server'],
    challenges: ['Public implementation details are limited'],
    future: 'Add a verified architecture summary and repository if available.',
    outcome: 'First prize at district level, as reported.',
  },
  {
    id: 'offline-theft-detection', number: '08', title: 'Offline Theft Detection System', category: 'Embedded security',
    description: 'An offline theft-detection project entry; the prototype and component details are not yet documented.',
    technologies: ['Embedded systems', 'Offline detection'], status: 'Planned', filters: ['Embedded', 'Firmware'],
    problem: 'Explore theft detection that can operate without a network connection.',
    approach: 'Project scope and implementation details are being confirmed.',
    hardware: ['To be documented'], software: ['To be documented'],
    challenges: ['Confirming sensing method and detection behavior'],
    future: 'Add verified components and test results when available.',
    outcome: 'Details not yet documented.',
  },
  {
    id: 'gatex', number: '09', title: 'GateX', category: 'Proximity-based gate',
    description: 'An ESP32 gate-automation prototype with proximity behavior, OLED feedback, and audible and visual indicators.',
    technologies: ['ESP32', 'Ultrasonic sensor', 'OLED', 'Buzzer'], status: 'Completed', filters: ['Embedded', 'IoT', 'Firmware', 'Hardware'],
    problem: 'Prototype proximity-based open/close behavior with a clear status display.',
    approach: 'Built and demonstrated the gate prototype with OLED status, buzzer mute control, and red/green indicators.',
    hardware: ['ESP32', 'Distance sensor', 'OLED', 'Buzzer', 'Status LEDs', 'Mute button'],
    software: ['Embedded C / C++', 'Sensor logic', 'Display and alert control'],
    challenges: ['Balancing automatic behavior with a manual mute control'],
    future: 'Further productization and public documentation.',
    outcome: 'Demonstrated prototype.',
  },
  {
    id: 'stm32-oscilloscope', number: '10', title: 'STM32 Oscilloscope', category: 'Embedded instrumentation',
    description: 'An STM32 oscilloscope prototype; final measurement specifications are not yet documented.',
    technologies: ['STM32', 'ADC', 'OLED'], status: 'Completed', filters: ['Embedded', 'Firmware', 'Hardware'],
    problem: 'Build an embedded waveform display around STM32 sampling.',
    approach: 'Developed an STM32-based oscilloscope prototype.',
    hardware: ['STM32', 'OLED'], software: ['Embedded C', 'ADC sampling', 'Waveform display'],
    challenges: ['Final measurement specifications have not been published'],
    future: 'Document validated sampling rate, input limits, and measurement results.',
    outcome: 'Prototype developed; measurement specifications not yet documented.',
  },
  {
    id: 'stm32-tinyml', number: '11', title: 'STM32 TinyML Classifier', category: 'Embedded ML',
    description: 'A TinyML classifier exploration at the initial development stage.',
    technologies: ['STM32', 'TinyML'], status: 'In Progress', filters: ['Embedded', 'Firmware', 'Hardware'],
    problem: 'Explore running a compact classifier on a microcontroller.',
    approach: 'Initial development is underway; no finished implementation is claimed.',
    hardware: ['STM32'], software: ['Embedded C', 'TinyML exploration'],
    challenges: ['Model and dataset details are not yet documented'],
    future: 'Record the dataset, model, memory use, and validation results after implementation.',
    outcome: 'Initial development stage.',
  },
]

export const experience = [
  {
    title: 'Electronics Technician · Freelance',
    date: 'Ongoing',
    duration: '3 years',
    description:
      'PCB fault diagnosis, circuit tracing, soldering, component replacement, and power-supply troubleshooting.',
  },
  {
    title: 'Embedded Systems Development Intern',
    date: 'Dewan VS Group of Engineering & Technology',
    duration: '2 months',
    description: 'Built two embedded-system projects and worked across more than five microcontroller platforms.',
  },
]

export const education = {
  degree: 'B.Tech ECE',
  field: '2025–2029 · AKTU',
  institution: 'Dewan VS Group of Engineering & Technology',
  location: 'Meerut, Uttar Pradesh, India',
}

export const certifications = [
  'Basic Computer Certificate',
  'Embedded Systems Development internship certificate',
  'Volunteering, coordination, and technical workshop certificates',
]

export const achievements = [
  {
    title: 'IEEE conference paper',
    detail: '“Sustainable Digital Development in the Vision of General User Security.”',
  },
  {
    title: 'NEXUS-6 · Savishkar 2026',
    detail: '3rd place among approximately 2,000 teams, as reported.',
  },
  {
    title: 'NEXUS-6 · Sewa Sankalp 2026',
    detail: '1st prize at state level, as reported.',
  },
  { title: 'IoT Server', detail: '1st prize at district level, as reported.' },
  { title: 'Smart Energy Monitor · Technophilia', detail: 'Winning project, as reported.' },
]

export const workshops = [
  'College embedded systems workshop · organizer, mentor, and trainer; supported by an IEEE Student Chapter and college club.',
  'Embedded systems workshop at Shobhit University.',
]
