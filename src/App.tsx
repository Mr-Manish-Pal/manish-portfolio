import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  GitBranch as Github,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import {
  achievements,
  certifications,
  education,
  experience,
  navItems,
  profile,
  projects,
  skills,
  socialLinks,
  workshops,
  type Project,
  type ProjectFilter,
} from './data/content'
import HardwareScene from './components/HardwareScene'
import portraitPhoto from './assets/manish-portrait.jpeg'
import campusPhoto from './assets/manish-campus.png'
import './App.css'

const projectFilters: ProjectFilter[] = ['Embedded', 'IoT', 'Firmware', 'Hardware']

function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
}: {
  id: string
  index: string
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow"><span>{index}</span>{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [projectFilter, setProjectFilter] = useState<ProjectFilter | 'All'>('All')

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) return

    document.documentElement.classList.add('has-motion')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    )

    const observeRevealElements = (root: ParentNode) => {
      root.querySelectorAll('.reveal:not(.is-visible)').forEach((element) => observer.observe(element))
    }

    observeRevealElements(document)
    const projectGrid = document.querySelector('.project-grid')
    const mutations = projectGrid && new MutationObserver((records) => {
      records.forEach(({ addedNodes }) => {
        addedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.matches('.reveal:not(.is-visible)')) observer.observe(node)
            observeRevealElements(node)
          }
        })
      })
    })
    if (projectGrid && mutations) mutations.observe(projectGrid, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutations?.disconnect()
      document.documentElement.classList.remove('has-motion')
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )

    document.querySelectorAll<HTMLElement>('#home, main section[id], #achievements').forEach((section) => {
      observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  const visibleProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((project) => project.filters.includes(projectFilter))

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#home" aria-label="Manish Pal, home" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">MP</span>
            <span className="brand-name">MANISH PAL<span> / EMBEDDED</span></span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <nav
            id="primary-navigation"
            className={`navigation${menuOpen ? ' is-open' : ''}`}
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : undefined}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            {socialLinks.resumeAvailable ? (
              <a className="nav-resume" href={socialLinks.resume} download aria-label="Download resume PDF">Resume <ArrowUpRight size={14} /></a>
            ) : (
              <span className="nav-resume is-placeholder" aria-label="Resume PDF not added yet">Resume <span>soon</span></span>
            )}
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-marquee" aria-hidden="true">
            <div className="hero-marquee-track">
              <span>BUILD · DEBUG · MEASURE · REPEAT ·&nbsp;</span>
              <span>BUILD · DEBUG · MEASURE · REPEAT ·&nbsp;</span>
            </div>
          </div>
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-kicker"><span className="availability-dot" /> ECE STUDENT <span className="kicker-divider">·</span> MEERUT, INDIA <span className="kicker-divider">·</span> OPEN TO COLLABS</p>
              <h1 id="hero-title">BUILDING<br />THINGS THAT<br /><span>WORK.</span></h1>
              <p className="hero-tagline">Embedded systems, firmware, and hardware debugging.</p>
              <p className="hero-description">I’m {profile.name}, an ECE student building with microcontrollers, sensors, and the occasional stubborn circuit.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore Builds <ArrowRight size={17} /></a>
                <a className="button button-secondary" href={socialLinks.resume} download>Resume <ArrowUpRight size={15} /></a>
              </div>
              <div className="social-row" aria-label="Social profiles">
                <a className="social-link" href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <Github size={18} /><span>GitHub</span><ExternalLink size={12} />
                </a>
                <a className="social-link" href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                  <span className="linkedin-icon" aria-hidden="true">in</span><span>LinkedIn</span><ExternalLink size={12} />
                </a>
                <a className="social-link" href={`mailto:${socialLinks.email}`} aria-label="Email address">
                  <Mail size={18} /><span>Email</span><ExternalLink size={12} />
                </a>
              </div>
            </div>
            <HeroArtwork />
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={15} /></a>
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <div className="section-container">
            <SectionHeading id="about-title" index="01" eyebrow="About / the person behind the board" title="Code is only half the circuit." description="I like the part where firmware meets a real board, a real signal, and a fault that needs finding." />
            <div className="about-layout">
              <div className="about-copy reveal">
                <p>{profile.about}</p>
                <p>{profile.aboutMore}</p>
                <div className="about-note"><span className="note-line" /><span>Build. Debug. Measure. Repeat.</span></div>
              </div>
              <div className="about-stats reveal" aria-label="Education and experience at a glance">
                <article><strong>25–29</strong><span>ECE · AKTU</span></article>
                <article><strong>03</strong><span>YEARS · ELECTRONICS</span></article>
                <article><strong>02</strong><span>MONTHS · INTERNSHIP</span></article>
                <article><strong>{String(projects.length).padStart(2, '0')}</strong><span>PROJECTS SHARED</span></article>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="section-container">
            <SectionHeading id="skills-title" index="02" eyebrow="Skills / credentials" title="Bench tools and proof of work." description="Three practical groups. No percentage bars, just the boards, protocols, and repair work I use." />
            <div className="skills-grid">
              {skills.map((group, index) => (
                <article className="skill-card reveal" key={group.label} style={{ '--card-index': index } as CSSProperties}>
                  <div className="skill-card-top"><span>0{index + 1}</span><span>{group.level}</span></div>
                  <h3>{group.label}</h3>
                  <ul className="tag-list">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              ))}
            </div>
            <div className="credentials" id="achievements">
              <p className="eyebrow"><span>EXPERIENCE / EDUCATION / CREDENTIALS</span></p>
              <div className="credentials-grid">
                <article className="credential-card">
                  <h3>Experience</h3>
                  {experience.map((item) => <div className="credential-entry" key={item.title}><strong>{item.title}</strong><span>{item.duration} · {item.date}</span><p>{item.description}</p></div>)}
                </article>
                <article className="credential-card">
                  <h3>Education</h3>
                  <div className="credential-entry"><strong>{education.degree}</strong><span>{education.field}</span><p>{education.institution} · {education.location}</p></div>
                  <h4>Certificates</h4>
                  <ul>{certifications.map((certification) => <li key={certification}>{certification}</li>)}</ul>
                </article>
                <article className="credential-card credential-wide">
                  <h3>Paper &amp; recognition</h3>
                  <ul>{achievements.map((achievement) => <li key={achievement.title}><strong>{achievement.title}</strong><span>{achievement.detail}</span></li>)}</ul>
                </article>
                <article className="credential-card credential-wide">
                  <h3>Workshops</h3>
                  <ul>{workshops.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-container">
            <div className="projects-heading">
            <SectionHeading id="projects-title" index="03" eyebrow="Selected work / build log" title="Projects built to learn by doing." description="Eleven project entries, from demonstrated builds to clearly marked plans. Open a spec sheet for the architecture, hardware, firmware, and debugging notes." />
              <span className="project-count"><strong>{String(projects.length).padStart(2, '0')}</strong><span>PROJECTS<br />SHARED</span></span>
            </div>

            <div className="filter-row" role="group" aria-label="Filter projects by category">
              <span className="filter-label">FILTER</span>
              {(['All', ...projectFilters] as const).map((filter) => (
                <button
                  key={filter}
                  className={`filter-button${projectFilter === filter ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={projectFilter === filter}
                  onClick={() => setProjectFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="project-grid" aria-live="polite">
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                />
              ))}
              {visibleProjects.length === 0 && (
                <p className="empty-filter">No projects currently match this filter.</p>
              )}
            </div>
          </div>
        </section>

        <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-inner reveal">
            <p className="eyebrow">CONTACT / OPEN TO GOOD PROBLEMS</p>
            <h2 id="contact-title">LET&apos;S BUILD<br />SOMETHING.</h2>
            <a className="contact-cta" href={`mailto:${socialLinks.email}`}>Start a conversation <ArrowUpRight size={18} /></a>
            <div className="contact-links" aria-label="Contact details">
              <a href={`mailto:${socialLinks.email}`}><Mail size={15} />{socialLinks.email}</a>
              <a href={`tel:${socialLinks.phone}`}><span>PH</span>{socialLinks.phone}</a>
              <a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={15} />GitHub</a>
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><span className="linkedin-icon" aria-hidden="true">in</span>LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand" href="#home" aria-label="Back to top">
            <span className="brand-mark">MP</span>
            <span className="brand-name">MANISH PAL<span> / ECE</span></span>
          </a>
          <nav className="footer-links" aria-label="Contact links">
            <a href={`mailto:${socialLinks.email}`}>{socialLinks.email}</a>
            <a href={`tel:${socialLinks.phone}`}>{socialLinks.phone}</a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub <ExternalLink size={12} /></a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={12} /></a>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Manish Pal. All rights reserved.</small>
          <a href="#home">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </footer>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <details className="project-row reveal" style={{ '--card-index': index } as CSSProperties}>
      <summary>
        <span className="project-number">{project.number}</span>
        <span className="project-name-block">
          <span className={`project-status status-${project.status.toLowerCase().replaceAll(' ', '-')}`}>
            <span />{project.status === 'Completed' ? 'Shipped' : project.status === 'In Progress' ? 'Active' : 'Planned'}
          </span>
          <strong>{project.title}</strong>
          <span className="project-category">{project.category}</span>
          <span className="project-tags" aria-label="Technologies">{project.technologies.map((tag) => <span key={tag}>{tag}</span>)}</span>
        </span>
        <span className="project-summary-copy">
          <span>{project.description}</span>
          <span className="project-outcome"><b>OUTCOME</b>{project.outcome}</span>
        </span>
        <span className="project-arrow" aria-hidden="true"><ArrowRight size={22} /></span>
      </summary>
      <div className="project-expanded">
        <ProjectVisual project={project} />
        <div className="project-expanded-copy">
          <div className="architecture-note"><span>01 / SYSTEM VIEW</span><strong>Hardware architecture</strong><p>{project.hardware.join('  →  ')}</p><small>Illustrative block flow · component layout not to scale</small></div>
          <div><h4>Problem</h4><p>{project.problem}</p></div>
          <div><h4>{project.status === 'Completed' ? 'Build' : project.status === 'In Progress' ? 'Current work' : 'Plan'}</h4><p>{project.approach}</p></div>
          <div><h4>Hardware</h4><ul>{project.hardware.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h4>Firmware &amp; stack</h4><ul>{project.software.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h4>Challenges</h4><ul>{project.challenges.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h4>Next</h4><p>{project.future}</p></div>
          {project.github && <a className="project-repo" href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> Repository <ArrowUpRight size={13} /></a>}
        </div>
      </div>
    </details>
  )
}

function ProjectVisual({ project }: { project: Project }) {
  const captions: Record<string, string> = {
    'nexus-6': 'Six-room monitoring · local dashboard',
    gatex: 'Proximity · gate state · alerts',
    'smart-energy-monitor': 'Electrical sensing · measurement flow',
    'stm32-oscilloscope': 'STM32 ADC · OLED waveform',
    'smart-attendance': 'ESP32-CAM · Raspberry Pi · OpenCV',
    'nexus-cloud': 'NEXUS · cloud extension',
    'iot-server': 'IoT devices · server project',
    'offline-theft-detection': 'Offline detection · project entry',
    'smart-garbage': 'Embedded systems · project entry',
    printerpro: 'Print workflow · Razorpay UPI',
    'stm32-tinyml': 'Microcontroller · TinyML exploration',
  }

  return (
    <figure className={`project-visual project-visual-${project.id}`}>
      <figcaption>{captions[project.id] ?? `${project.category} · project overview`} · illustrative, not to scale or live data</figcaption>
      <div className="project-illustration" aria-hidden="true">
        {!['nexus-6', 'gatex', 'smart-energy-monitor', 'stm32-oscilloscope'].includes(project.id) && (
          <svg viewBox="0 0 600 180">
            <path className="illustration-traces" d="M90 90h130m160 0h130M220 90v-34m160 34v34" />
            <g className="illustration-device"><rect x="54" y="58" width="90" height="64" rx="3" /><rect x="456" y="58" width="90" height="64" rx="3" /></g>
            <g className="illustration-board"><rect x="220" y="38" width="160" height="104" rx="4" /><rect x="272" y="65" width="56" height="50" rx="2" /></g>
            <g className="illustration-detail"><circle cx="99" cy="90" r="8" /><circle cx="501" cy="90" r="8" /><circle cx="239" cy="57" r="3" /><circle cx="361" cy="123" r="3" /></g>
          </svg>
        )}
        {project.id === 'nexus-6' && (
          <svg viewBox="0 0 600 180">
            <g className="illustration-traces">
              <path d="M145 46h80v34h65M145 134h80v-34h65M455 46h-70v34h-75M455 134h-70v-34h-75" />
            </g>
            <g className="illustration-board">
              <rect x="240" y="52" width="125" height="76" rx="3" />
              <rect x="268" y="70" width="52" height="38" rx="2" />
              <circle cx="252" cy="63" r="3" /><circle cx="353" cy="117" r="3" />
            </g>
            <g className="illustration-device">
              <rect x="70" y="27" width="76" height="38" rx="3" /><rect x="70" y="115" width="76" height="38" rx="3" />
              <rect x="454" y="27" width="76" height="38" rx="3" /><rect x="454" y="115" width="76" height="38" rx="3" />
            </g>
            <g className="illustration-detail"><circle cx="88" cy="46" r="5" /><circle cx="488" cy="46" r="5" /><circle cx="88" cy="134" r="5" /><circle cx="488" cy="134" r="5" /></g>
          </svg>
        )}
        {project.id === 'gatex' && (
          <svg viewBox="0 0 600 180">
            <path className="illustration-traces" d="M102 136h390M180 55v38h72M422 55v38h-72M314 93h108" />
            <g className="illustration-board"><rect x="248" y="74" width="112" height="70" rx="4" /><rect x="278" y="91" width="52" height="30" rx="2" /></g>
            <g className="illustration-device"><rect x="142" y="31" width="76" height="44" rx="4" /><rect x="393" y="31" width="64" height="43" rx="3" /></g>
            <g className="illustration-detail"><circle cx="160" cy="53" r="9" /><circle cx="198" cy="53" r="9" /><path d="M425 31v-16m-12 16v-16" /></g>
            <path className="illustration-accent" d="M102 135h22l15-13 15 13h28m242 0h29l15-13 15 13h9" />
          </svg>
        )}
        {project.id === 'smart-energy-monitor' && (
          <svg viewBox="0 0 600 180">
            <path className="illustration-traces" d="M147 91h57m83 0h50m83 0h35" />
            <g className="illustration-device"><rect x="61" y="55" width="87" height="73" rx="4" /><rect x="205" y="55" width="83" height="73" rx="4" /><rect x="421" y="55" width="117" height="73" rx="4" /></g>
            <g className="illustration-board"><rect x="337" y="62" width="77" height="60" rx="3" /><rect x="358" y="78" width="35" height="27" rx="2" /></g>
            <g className="illustration-detail"><path d="M80 92h17l8-18 10 36 10-18h9M222 91h48m-42-12h36m-36 24h30" /></g>
            <path className="illustration-accent" d="M147 91h57m84 0h49m77 0h7" />
          </svg>
        )}
        {project.id === 'stm32-oscilloscope' && (
          <svg viewBox="0 0 600 180">
            <path className="illustration-traces" d="M172 94h62m124 0h64" />
            <g className="illustration-board"><rect x="228" y="44" width="139" height="100" rx="4" /><rect x="270" y="77" width="56" height="44" rx="2" /></g>
            <g className="illustration-device"><rect x="420" y="47" width="130" height="91" rx="5" /><rect x="433" y="59" width="104" height="65" rx="2" /></g>
            <path className="illustration-accent" d="M442 94h13l8-15 10 32 10-49 10 39 11-14h29" />
            <g className="illustration-detail"><circle cx="247" cy="62" r="3" /><circle cx="349" cy="128" r="3" /><path d="M80 85h72v18h20" /></g>
          </svg>
        )}
      </div>
    </figure>
  )
}

function HeroArtwork() {
  const [view, setView] = useState<'portrait' | 'campus' | 'hardware'>('portrait')
  const [sceneState, setSceneState] = useState<'loading' | 'ready' | 'fallback'>('loading')
  const setReady = useCallback(() => setSceneState('ready'), [])
  const setFallback = useCallback(() => setSceneState('fallback'), [])

  return (
    <div className="hero-art reveal" role="group" aria-label="Portrait and hardware studies">
      <div className="art-switches" role="group" aria-label="Choose portrait, campus, or hardware view">
        <button type="button" aria-pressed={view === 'portrait'} onClick={() => setView('portrait')}>Portrait</button>
        <button type="button" aria-pressed={view === 'campus'} onClick={() => setView('campus')}>Campus</button>
        <button type="button" aria-pressed={view === 'hardware'} onClick={() => setView('hardware')}>Hardware</button>
      </div>
      {view === 'portrait' && <img key="portrait" className="portrait-image art-image" src={portraitPhoto} alt="Manish Pal wearing a dark blazer" fetchPriority="high" decoding="async" />}
      {view === 'campus' && <img key="campus" className="campus-image art-image" src={campusPhoto} alt="Manish Pal standing on campus" decoding="async" />}
      {view === 'hardware' && (
        <>
          <div className="workbench-fallback" aria-hidden="true">
            <div className="fallback-board fallback-blue-pill">
              <span className="fallback-usb" /><span className="fallback-pill-chip" />
              <span className="fallback-crystal" /><span className="fallback-reset" />
              <span className="fallback-passive passive-one" /><span className="fallback-passive passive-two" />
              <span className="fallback-led" /><span className="fallback-headers fallback-headers-left" />
              <span className="fallback-headers fallback-headers-right" />
            </div>
          </div>
          <div className="hardware-scene"><HardwareScene onReady={setReady} onUnavailable={setFallback} /></div>
          <span className="scene-loading" role="status" aria-live="polite">
            {sceneState === 'loading' ? 'LOADING BOARD STUDY' : sceneState === 'fallback' ? 'STATIC BOARD VIEW' : ''}
          </span>
        </>
      )}
      <span className="scene-caption" aria-live="polite">{view === 'hardware' ? 'ESP32 // HARDWARE BUILD' : view === 'campus' ? 'DVSIET // LAB BENCH' : 'MANISH PAL // ECE STUDENT'}</span>
    </div>
  )
}

export default App
