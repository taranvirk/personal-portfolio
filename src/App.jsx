import { useEffect } from 'react'

const experiences = [
  {
    role: 'Rental Car Agent',
    company: 'Bargain Car Rental',
    date: 'May 2022 - Aug 2023 · Sep 2025 - May 2026',
    location: 'Mississauga, Ontario',
    bullets: [
      'I helped customers choose vehicles, answered calls, and prepared accurate rental agreements.',
      'I used Navotar to manage agreements, update vehicle records, and help track a fleet of roughly 100 vehicles.',
      'I coordinated with insurance advisors on rental authorizations and extensions.',
    ],
  },
  {
    role: 'Electronics Product Tester',
    company: 'Best Buy Canada',
    date: 'Jan 2025 - Jul 2025',
    location: 'Brampton, Ontario',
    bullets: [
      'I tested, reset, reimaged, and quality-checked about 30 electronic units each day.',
      'I documented results, shared clear product feedback, and routed devices to the right locations.',
      'I kept my product knowledge current so I could troubleshoot efficiently and consistently.',
    ],
  },
  {
    role: 'Sales Associate',
    company: 'Jack & Jones',
    date: 'Oct 2023 - Dec 2024',
    location: 'Halton Hills, Ontario',
    bullets: [
      'I helped customers find what they needed and handled sales transactions accurately.',
      'I used Salesforce to follow store targets and support day-to-day sales operations.',
      'I kept merchandise organized, restocked, and presented clearly for a better shopping experience.',
    ],
  },
  {
    role: 'Cultural Dance Instructor / Event Volunteer',
    company: 'Nachdi Jawani',
    date: 'Jan 2018 - Mar 2020',
    location: 'Brampton, Ontario',
    bullets: [
      'I taught Bhangra to students of different ages and helped create an encouraging environment.',
      'I supported events, managed cash flow, and prepared accurate receipts when needed.',
    ],
  },
]

const projects = [
  {
    number: '01',
    title: 'Snapshare',
    subtitle: 'Social media platform',
    date: 'May 2025 - Aug 2025',
    stack: ['React', 'Node.js', 'JavaScript', 'SQL', 'Supabase'],
    description:
      'I built a full-stack, Instagram-style web app with authentication, profiles, posts, likes, comments, and a dynamic home feed.',
    details: [
      'I designed and managed the Supabase tables behind accounts, content, and social interactions.',
      'I built the interface to respond smoothly across screen sizes and keep the main interactions easy to follow.',
    ],
  },
  {
    number: '02',
    title: 'Stock Strategy Dashboard',
    subtitle: 'Interactive backtesting tool',
    date: 'May 2024 - Jul 2024',
    stack: ['Python', 'Streamlit', 'pandas', 'Plotly', 'yfinance'],
    description:
      'I created an interactive dashboard for multiple stock tickers, portfolio simulations, and strategy backtesting.',
    details: [
      'I implemented Buy and Hold, SMA crossover, and RSI mean-reversion strategy models.',
      'I calculated returns, volatility, Sharpe ratio, and maximum drawdown to make comparisons useful.',
    ],
  },
  {
    number: '03',
    title: 'Media Center',
    subtitle: 'Embedded systems project',
    date: 'Nov 2023',
    stack: ['C', 'ARM Cortex-M3', 'GPIO', 'UART', 'SPI'],
    description:
      'I built an embedded media center on the MCB1700 board with a photo gallery, MP3 player, and interactive game.',
    details: [
      'I implemented GPIO, UART, and SPI drivers for hardware communication and peripheral control.',
      'I used interrupts and task scheduling to keep the system responsive and stable.',
    ],
  },
]

const skillGroups = [
  { label: 'Languages', items: ['Python', 'Java', 'C', 'JavaScript', 'SQL', 'HTML/CSS'] },
  { label: 'Frameworks / Technologies', items: ['React', 'Node.js', 'Flask', 'Supabase'] },
  { label: 'Developer Tools', items: ['Git', 'GitHub', 'VS Code', 'Eclipse'] },
  { label: 'Platforms', items: ['Linux', 'Google Cloud Platform'] },
]

const strengths = [
  {
    index: '01',
    title: 'I build across the stack.',
    copy: 'I like seeing how the interface, server, and data layer fit together, then shaping them into one clear experience.',
  },
  {
    index: '02',
    title: 'I test the details.',
    copy: 'My QA background taught me to look past the happy path, document what I find, and keep improving until things feel dependable.',
  },
  {
    index: '03',
    title: 'I learn by making.',
    copy: 'From social apps to embedded systems, I am most engaged when I can turn a new concept into something people can actually use.',
  },
]

function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...props }) {
  return (
    <Tag className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}ms` }} {...props}>
      {children}
    </Tag>
  )
}

function SectionHeading({ number, eyebrow, title, copy }) {
  return (
    <Reveal className="section-heading">
      <div className="section-kicker">
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      <p>{copy}</p>
    </Reveal>
  )
}

function App() {
  useEffect(() => {
    const updateProgress = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      const progress = total > 0 ? window.scrollY / total : 0
      document.documentElement.style.setProperty('--scroll-progress', progress)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.13 },
    )

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateProgress)
    }
  }, [])

  const moveSpotlight = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`)
  }

  return (
    <div className="site-shell">
      <div className="scroll-progress" aria-hidden="true" />

      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#home" className="brand" aria-label="Taranvir Khakh, back to top">
            <div className="brand-mark">TK</div>
            <div>
              <strong>Taranvir Khakh</strong>
              <span>Software Engineer</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
          </nav>

          <a className="button button-small nav-cta" href="mailto:taranvirkhakh@hotmail.com">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="home" onPointerMove={moveSpotlight}>
          <div className="hero-spotlight" aria-hidden="true" />
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />

          <div className="container hero-grid">
            <Reveal className="hero-content">
              <div className="availability-pill">
                <span className="status-dot" />
                Open to software opportunities
              </div>

              <p className="hero-intro">Hi, I&apos;m Taranvir.</p>
              <h1>
                I build software that is
                <span className="gradient-text"> practical, polished, and reliable.</span>
              </h1>
              <p className="hero-copy">
                I&apos;m a Computer Engineering graduate who enjoys turning ideas into useful products. I work across
                full-stack development, testing, and embedded systems, with a focus on making every detail feel clear.
              </p>

              <div className="hero-actions">
                <a className="button" href="#work">
                  Explore my work <span aria-hidden="true">↓</span>
                </a>
                <a className="button button-secondary" href="/Taranvir_Khakh_Resume.pdf" target="_blank" rel="noreferrer">
                  View my resume <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="hero-footnote">
                <span>Brampton, Ontario</span>
                <span className="hero-footnote-line" />
                <a href="mailto:taranvirkhakh@hotmail.com">taranvirkhakh@hotmail.com</a>
              </div>
            </Reveal>

            <Reveal className="hero-visual" delay={130}>
              <div className="orbit orbit-one" aria-hidden="true" />
              <div className="orbit orbit-two" aria-hidden="true" />
              <span className="floating-tag floating-tag-react">React</span>
              <span className="floating-tag floating-tag-python">Python</span>
              <span className="floating-tag floating-tag-sql">SQL</span>
              <span className="floating-tag floating-tag-c">C</span>

              <div className="code-card glass-card">
                <div className="code-card-bar">
                  <div className="window-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span>taranvir.profile</span>
                </div>
                <div className="code-lines" aria-label="Professional profile">
                  <p className="code-line code-delay-1"><span className="code-key">const</span> builder = {'{'}</p>
                  <p className="code-line code-delay-2">&nbsp;&nbsp;degree: <span className="code-string">&apos;Computer Engineering&apos;</span>,</p>
                  <p className="code-line code-delay-3">&nbsp;&nbsp;focus: <span className="code-string">&apos;Software Engineering&apos;</span>,</p>
                  <p className="code-line code-delay-4">&nbsp;&nbsp;mindset: [<span className="code-string">&apos;build&apos;</span>, <span className="code-string">&apos;test&apos;</span>, <span className="code-string">&apos;improve&apos;</span>],</p>
                  <p className="code-line code-delay-5">&nbsp;&nbsp;status: <span className="code-string">&apos;ready to contribute&apos;</span></p>
                  <p className="code-line code-delay-6">{'}'};</p>
                  <p className="code-line code-delay-7"><span className="code-comment">// Let&apos;s create something useful.</span><span className="typing-cursor" aria-hidden="true" /></p>
                </div>
              </div>

              <div className="visual-stat visual-stat-top">
                <span>My range</span>
                <strong>Web ↔ Embedded</strong>
              </div>
              <div className="visual-stat visual-stat-bottom">
                <span>My process</span>
                <strong>Build · Test · Refine</strong>
              </div>
            </Reveal>
          </div>

          <div className="container hero-marquee" aria-label="Areas of focus">
            <div className="marquee-track">
              {[...Array(2)].flatMap((_, setIndex) =>
                ['Full-Stack Development', 'Quality Assurance', 'Responsive Interfaces', 'Embedded Systems'].map((item) => (
                  <span key={`${setIndex}-${item}`}>{item} <i>✦</i></span>
                )),
              )}
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <SectionHeading
              number="01"
              eyebrow="About me"
              title="I care about how software works—and how it feels to use."
              copy="My background sits at the intersection of software engineering and hands-on technical work. I enjoy learning quickly, asking the right questions, and leaving every project more dependable than I found it."
            />

            <div className="strength-grid">
              {strengths.map((strength, index) => (
                <Reveal as="article" className="strength-card" delay={index * 90} key={strength.index}>
                  <span className="strength-index">{strength.index}</span>
                  <div className="strength-icon" aria-hidden="true">{index === 0 ? '⌘' : index === 1 ? '✓' : '↗'}</div>
                  <h3>{strength.title}</h3>
                  <p>{strength.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="work">
          <div className="container">
            <SectionHeading
              number="02"
              eyebrow="Selected work"
              title="Projects where I turned what I was learning into something real."
              copy="Each project pushed me into a different part of engineering—from social product design to financial analysis and low-level hardware control."
            />

            <div className="projects-list">
              {projects.map((project, index) => (
                <Reveal as="article" className="project-card" delay={index * 80} key={project.title}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-content">
                    <div className="project-heading-row">
                      <div>
                        <p className="project-subtitle">{project.subtitle}</p>
                        <h3>{project.title}</h3>
                      </div>
                      <span className="project-date">{project.date}</span>
                    </div>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-details">
                      {project.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                    <div className="tag-row">
                      {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
                    </div>
                  </div>
                  <div className="project-arrow" aria-hidden="true">↗</div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="container">
            <SectionHeading
              number="03"
              eyebrow="Experience"
              title="I bring technical discipline and people skills to the same table."
              copy="Working across testing, customer service, sales, and instruction taught me how to stay organized, communicate clearly, and adapt when the situation changes."
            />

            <div className="timeline">
              {experiences.map((job, index) => (
                <Reveal as="article" className="timeline-item" delay={index * 65} key={`${job.company}-${job.role}`}>
                  <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
                  <div className="timeline-content">
                    <div className="timeline-heading">
                      <div>
                        <p>{job.company}</p>
                        <h3>{job.role}</h3>
                      </div>
                      <div className="timeline-meta">
                        <span>{job.date}</span>
                        <span>{job.location}</span>
                      </div>
                    </div>
                    <ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="skills-glow" aria-hidden="true" />
          <div className="container skills-layout">
            <div>
              <SectionHeading
                number="04"
                eyebrow="Technical toolkit"
                title="The tools I use to move from idea to working product."
                copy="I am comfortable learning new technology when a project calls for it. These are the tools I have already used to build, test, and ship my work."
              />
              <Reveal className="education-note" delay={90}>
                <span>Education</span>
                <h3>Toronto Metropolitan University</h3>
                <p>BEng, Computer Engineering</p>
                <p>Software Engineering Option · May 2025</p>
              </Reveal>
            </div>

            <div className="skill-panels">
              {skillGroups.map((group, index) => (
                <Reveal as="article" className="skill-panel" delay={index * 80} key={group.label}>
                  <div className="skill-panel-heading">
                    <span>0{index + 1}</span>
                    <h3>{group.label}</h3>
                  </div>
                  <div className="tag-row">
                    {group.items.map((item) => <span className="tag tag-dark" key={item}>{item}</span>)}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container">
            <Reveal className="contact-card">
              <div className="contact-orbit contact-orbit-one" aria-hidden="true" />
              <div className="contact-orbit contact-orbit-two" aria-hidden="true" />
              <p className="contact-kicker">Have a role or project in mind?</p>
              <h2>Let&apos;s build something <span>worth using.</span></h2>
              <p className="contact-copy">
                I&apos;m looking for opportunities where I can contribute, keep learning, and help a team create reliable software.
              </p>
              <div className="contact-actions">
                <a className="button button-light" href="mailto:taranvirkhakh@hotmail.com">
                  Send me an email <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-ghost" href="/Taranvir_Khakh_Resume.pdf" target="_blank" rel="noreferrer">Read my resume</a>
              </div>
              <div className="contact-details">
                <a href="mailto:taranvirkhakh@hotmail.com">taranvirkhakh@hotmail.com</a>
                <span>•</span>
                <a href="tel:6475746949">647-574-6949</a>
                <span>•</span>
                <span>Brampton, Ontario</span>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <span>© 2026 Taranvir Khakh</span>
          <span>Designed and built by me.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
