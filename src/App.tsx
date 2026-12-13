import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowUp, ArrowUpRight, Check, CodeXml, Copy, Database, Download,
  Github, GraduationCap, Linkedin, Mail, Monitor, ScrollText, ShieldCheck,
  TestTubeDiagonal, Trophy, Workflow,
} from 'lucide-react'
import { Header } from './Header'
import { Projects, CaseStudy } from './Projects'
import { academic, email, experience, github, linkedin, resume } from './content'

function Location() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const clock = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', hour: 'numeric', minute: '2-digit' })
    const tick = () => setTime(clock.format(new Date()))
    tick()
    const interval = setInterval(tick, 10000)
    return () => clearInterval(interval)
  }, [])
  return <p className="location kicker">
    <span className="dot" aria-hidden="true" /> Dhaka, Bangladesh {time && <span className="clock">{time}</span>}
  </p>
}

function Hero() {
  return <section className="hero" aria-label="Introduction">
    <div className="container hero-inner">
      <div className="intro">
        <Location />
        <h1>Hi, I’m <em>Tawsif<span>.</span>
          <svg viewBox="0 0 245 20" aria-hidden="true" preserveAspectRatio="none">
            <path d="M3 14Q76 -3 169 4T242 13Q130 3 7 19Z" fill="currentColor" />
          </svg>
        </em></h1>
        <p className="role">Full-stack software engineer</p>
        <p className="intro-copy">I build web apps with <strong>React</strong>, <strong>Java</strong>, and <strong>Spring Boot</strong>. At BRAC IT, I work on the services behind sales pipelines, support tickets, and loan proposals.</p>
        <div className="actions">
          <a href="#projects" className="button primary">View projects <ArrowDown /></a>
          <a href={resume} download className="button"><Download /> Download résumé</a>
        </div>
        <div className="social">
          <a href={github} target="_blank" rel="noreferrer"><Github /> GitHub</a>
          <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
          <a href={'mailto:' + email}><Mail /> Email</a>
        </div>
      </div>
      <div className="illustration">
        <img src="assets/workstation.webp" alt="Illustration of a retro computer with a green terminal, coffee mug, and houseplant" width="1536" height="1024" fetchPriority="high" />
      </div>
    </div>
  </section>
}

function Experience() {
  return <section className="section container split" id="experience">
    <div>
      <h2>Experience<span>.</span></h2>
      <div className="position">
        <p className="kicker">Dec 2024 – Present</p>
        <h3>Software Engineer</h3>
        <p>BRAC IT Services Ltd. · Dhaka</p>
      </div>
    </div>
    <div className="history">
      {experience.map(({ title, text, tools }) => <article key={title}>
        <h3>{title}</h3>
        <p>{text}</p>
        <p className="tech">{tools}</p>
      </article>)}
    </div>
  </section>
}

const skills = [
  [Monitor, 'Frontend', 'React, TypeScript, JavaScript, Next.js, HTML, CSS, Tailwind CSS, WebSocket'],
  [CodeXml, 'Backend', 'Java, Spring Boot, Spring Security, JPA, Hibernate, REST, OpenAPI, Node.js'],
  [Database, 'Data & messaging', 'PostgreSQL, MySQL, MongoDB, Redis, RabbitMQ, Flyway'],
  [Workflow, 'Architecture', 'Flowable BPMN, domain-driven design, CQRS, sagas, transactional outbox, microservices, idempotency'],
  [ShieldCheck, 'Identity & access', 'Keycloak, OAuth 2.0, OpenID Connect, PKCE, JWT, role-based access control'],
  [TestTubeDiagonal, 'Testing & operations', 'JUnit, Mockito, Testcontainers, Docker, Gradle, GitHub Actions, Prometheus, Grafana'],
] as const

function Skills() {
  return <section className="section container" id="capabilities">
    <h2>Skills & tools<span>.</span></h2>
    <div className="skill-grid">
      {skills.map(([Icon, title, text]) => <div key={title}>
        <h3><Icon />{title}</h3>
        <p>{text}</p>
      </div>)}
    </div>
  </section>
}

function About() {
  return <section className="section container split" id="background">
    <div>
      <h2>About me<span>.</span></h2>
      <p>I’m Kazi Md. Tawsif Rahman, a software engineer based in Dhaka. I like working on both sides of a feature, from what a user sees when they click a button to what happens if the request arrives twice.</p>
      <a className="link" href={academic} target="_blank" rel="noreferrer">Academic portfolio <ArrowUpRight /></a>
    </div>
    <div className="background-list">
      <article>
        <h3><GraduationCap />Education</h3>
        <p>B.Sc. in Computer Science & Engineering, Chittagong University of Engineering and Technology (CUET), 2024 · CGPA 3.59/4.00</p>
      </article>
      <article>
        <h3><Trophy />Competitive programming</h3>
        <p>Codeforces Specialist (1500+). Finalist at CUET IUPC in 2023 and 2024, and CUET Tech Carnival in 2020.</p>
      </article>
      <article>
        <h3><ScrollText />Publications</h3>
        <p>My 2024 papers cover <a href="https://doi.org/10.5815/ijmsc.2024.03.02" target="_blank" rel="noreferrer">fraud detection with machine learning</a> and an <a href="https://doi.org/10.1109/CSITSS64042.2024.10817002" target="_blank" rel="noreferrer">insurance awareness app</a>.</p>
      </article>
    </div>
  </section>
}

function CopyEmail() {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied')
    } catch {
      setStatus('Select the email address to copy it manually.')
    }
  }
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(''), 3500)
    return () => clearTimeout(timer)
  }, [status])
  return <>
    <button className="icon-button js" onClick={copy} aria-label="Copy email address">
      {status === 'Copied' ? <Check /> : <Copy />}
    </button>
    <span className="copy-status" role="status">{status}</span>
  </>
}

function Contact() {
  return <footer id="contact">
    <div className="container">
      <div className="contact-content spread">
        <div>
          <h2>Let’s talk<span>.</span></h2>
          <p>I’m interested in full-stack and Java backend roles.</p>
        </div>
        <div className="email">
          <a href={'mailto:' + email}>{email} <ArrowUpRight /></a><CopyEmail />
        </div>
      </div>
      <div className="footer-links spread">
        <p>© 2026 Kazi Md. Tawsif Rahman</p>
        <div>
          <a href={github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={resume} download>Résumé (PDF)</a>
          <a href="#top">Back to top <ArrowUp /></a>
        </div>
      </div>
    </div>
  </footer>
}

export function App() {
  return <>
    <a className="skip" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content">
      <Hero />
      <Projects />
      <CaseStudy />
      <Experience />
      <Skills />
      <About />
    </main>
    <Contact />
  </>
}
