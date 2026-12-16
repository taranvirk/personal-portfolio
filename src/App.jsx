import { useEffect, useRef, useState } from 'react'
import {
  Check, CodeXml, Copy, Eye, FileText, GraduationCap, Mail, MapPin, Menu, Phone, X,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { email, github, jobs, linkedIn, projects, resume, skills } from './portfolio'
import Preview from './Previews'

const sections = ['Home', 'Projects', 'Experience', 'Skills', 'Contact']

function External({ children, ...props }) {
  return <a target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

function Logo() {
  return <a className="logo" href="#home" aria-label="Taranvir Khakh home">
    &lt;<span>TK</span>/&gt;
  </a>
}

function ResumeLink() {
  return <External href={resume} className="btn secondary"><FileText/>Resume</External>
}

function Socials() {
  return <>
    <External href={github} aria-label="GitHub profile"><FaGithub/></External>
    <External href={linkedIn} aria-label="LinkedIn profile"><FaLinkedinIn/></External>
  </>
}

function Header() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  useEffect(() => {
    const nodes = sections.map(label => document.getElementById(label.toLowerCase()))
    function track() {
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      const current = end ? nodes.at(-1) : nodes.findLast(node => node.getBoundingClientRect().top <= 112)
      setActive(current?.id || 'home')
    }
    function dismiss(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    if (open) window.addEventListener('keydown', dismiss)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
      window.removeEventListener('keydown', dismiss)
    }
  }, [open])

  return <header onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
    <div className="container bar" onClick={e => { if (e.target.closest('a')) setOpen(false) }}>
      <Logo/>
      <ResumeLink/>
      <button className="menu" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="primary" ref={toggle} onClick={() => setOpen(!open)}>
        {open ? <X/> : <Menu/>}
      </button>
      <nav id="primary" aria-label="Main" className={open ? 'open' : ''}>
        {sections.map(label => {
          const id = label.toLowerCase()
          return <a href={'#' + id} key={id} aria-current={active === id ? 'location' : undefined}>{label}</a>
        })}
      </nav>
    </div>
  </header>
}

function Intro() {
  return <section id="home" className="hero" aria-labelledby="name">
    <div className="scene" aria-hidden="true">
      <div className="sky"><i/><i/><i/><i/><i/></div>
    </div>
    <div className="container">
      <div className="intro">
        <span className="status">Open to work</span>
        <h1 id="name">Taranvir Khakh<span>.</span></h1>
        <p className="role">Full-Stack Developer</p>
        <p className="bio">I build real-time apps, APIs, and machine learning tools. I studied computer engineering at Toronto Metropolitan University.</p>
        <div className="actions">
          <a href="#projects" className="btn primary"><CodeXml/>View projects</a>
          <a href="#contact" className="btn secondary"><Mail/>Get in touch</a>
        </div>
        <div className="socials">
          <Socials/>
          <span><MapPin/>Brampton, ON</span>
        </div>
      </div>
    </div>
  </section>
}

function Repositories({ project }) {
  return project.links.map(([label, repo]) =>
    <External key={repo} className="text-link" href={github + '/' + repo}
      aria-label={project.title + (label === 'GitHub' ? '' : ' ' + label) + ' on GitHub'}>
      <FaGithub/>{label}
    </External>
  )
}

function Technology({ tags }) {
  return <ul className="tags" aria-label="Technologies">
    {tags.map(tag => <li key={tag}>{tag}</li>)}
  </ul>
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  return <dialog ref={dialog} aria-labelledby="project-title"
    onClick={e => { if (e.target === e.currentTarget) onClose() }}
    onCancel={onClose}>
    <div className="dialog-body">
      <div className="dialog-top">
        <div>
          <p className="category">Interactive preview · Sample data</p>
          <h2 id="project-title">{project.title}</h2>
        </div>
        <button className="close" aria-label="Close preview" onClick={onClose}><X/></button>
      </div>
      <Preview id={project.id} interactive/>
      <p>{project.details}</p>
      <p>{project.evidence}</p>
      <Technology tags={project.tags}/>
      <div className="project-actions"><Repositories project={project}/></div>
    </div>
  </dialog>
}

function Projects() {
  const [selected, setSelected] = useState(null)
  return <section id="projects" className="container block">
    <div className="section-head">
      <h2>Selected projects</h2>
      <External className="text-link" href={github + '?tab=repositories'}><FaGithub/>All repositories</External>
    </div>
    <div className="grid">
      {projects.map(project =>
        <article key={project.id} className="project reveal">
          <Preview id={project.id}/>
          <div className="project-body">
            <p className="category">{project.type}</p>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <Technology tags={project.tags.slice(0, 5)}/>
            <div className="project-actions">
              <Repositories project={project}/>
              <button className="text-link" aria-label={'Preview ' + project.title}
                aria-haspopup="dialog" onClick={() => setSelected(project)}><Eye/>Preview</button>
            </div>
          </div>
        </article>
      )}
    </div>
    {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)}/>}
  </section>
}

function Experience() {
  return <section className="container block" id="experience">
    <h2>Work experience</h2>
    <div className="timeline">
      {jobs.map(job =>
        <article className="job reveal" key={job.company}>
          <div>
            <h3>{job.company}</h3>
            {job.dates.map(date => <p key={date}>{date}</p>)}
            <span>{job.city}</span>
          </div>
          <div><h4>{job.role}</h4><p>{job.description}</p></div>
        </article>
      )}
    </div>
  </section>
}

function Skills() {
  return <section id="skills" className="container block background">
    <div>
      <h2>Education</h2>
      <div className="education reveal">
        <GraduationCap/>
        <h3>Toronto Metropolitan University</h3>
        <p>Formerly Ryerson University</p>
        <h4>BEng in Computer Engineering</h4>
        <p>Software Engineering Option</p>
        <p>Toronto, ON · May 2025</p>
      </div>
    </div>
    <div>
      <h2>Technical skills</h2>
      <dl className="reveal">{skills.map(([field, tools]) =>
        <div key={field}><dt>{field}</dt><dd>{tools}</dd></div>
      )}</dl>
    </div>
  </section>
}

function Contact() {
  const [copied, setCopied] = useState('')
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(''), 2500)
    return () => clearTimeout(timer)
  }, [copied])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied('Copied')
    } catch {
      setCopied('Select the address to copy it')
    }
  }
  return <section id="contact">
    <div className="container block reveal">
      <h2>Get in touch</h2>
      <p>I’m looking for full-stack and backend developer roles. If you’re hiring or curious about one of my projects, I’d love to hear from you.</p>
      <div className="email">
        <a href={'mailto:' + email}>{email}</a>
        <button aria-label="Copy email address" onClick={copyEmail}>
          {copied === 'Copied' ? <Check/> : <Copy/>}
          <span role="status">{copied}</span>
        </button>
      </div>
      <a className="phone" href="tel:+16475746949"><Phone/>647-574-6949</a>
      <div className="socials"><Socials/><ResumeLink/></div>
    </div>
  </section>
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('visible')
          observer.unobserve(target)
        }
      })
    })
    document.querySelectorAll('.reveal').forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  return <>
    <a href="#projects" className="skip">Skip to projects</a>
    <Header/>
    <main>
      <Intro/>
      <Projects/>
      <Experience/>
      <Skills/>
      <Contact/>
    </main>
    <footer className="container">
      <Logo/>
      <span>© {new Date().getFullYear()} Taranvir Khakh</span>
      <a href="#home">Back to top</a>
    </footer>
  </>
}
