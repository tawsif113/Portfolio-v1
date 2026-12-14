import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Github, Play, X } from 'lucide-react'
import { consistencyStep, incidents, lab, loanDemo, loanDesk, loanRoutes, loanSteps, projects } from './content'

type Filter = 'All' | (typeof projects)[number]['category']
const filters: Filter[] = ['All', 'Full-stack', 'Backend']

function LoanWalkthrough() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [route, setRoute] = useState(1)
  const steps = [...loanSteps, ...loanRoutes[route].steps, consistencyStep]
  const [title, story, trace] = steps[index]
  const last = index === steps.length - 1

  return <>
    <button className="link js" onClick={() => {
      setIndex(0)
      setRoute(1)
      dialog.current?.showModal()
    }}>Follow a loan <ArrowRight /></button>
    <dialog ref={dialog} aria-labelledby="flow-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="walkthrough">
        <div className="spread">
          <h2 id="flow-title">Inside LoanDesk</h2>
          <button className="icon-button" aria-label="Close walkthrough" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <p className="route-label">Follow the full workflow or <a className="link" href={loanDemo} target="_blank" rel="noreferrer">try the live demo <ArrowUpRight /></a></p>
        <div className="routes" role="group" aria-label="Sample decision path">
          {loanRoutes.map(({ label }, i) => <button key={label} aria-pressed={route === i} onClick={() => {
            setRoute(i)
            setIndex(Math.min(index, loanSteps.length))
          }}>{label}</button>)}
        </div>
        <div className="progress" aria-hidden="true">
          {steps.map(([label], i) => <span key={label} className={i <= index ? 'done' : ''} />)}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p className="kicker">Step {index + 1} of {steps.length}</p>
          <h3>{title}</h3>
          <p>{story}</p>
          <code>{trace}</code>
        </div>
        <div className="spread">
          <button className="link" disabled={index === 0} onClick={() => setIndex(index - 1)}><ArrowLeft /> Back</button>
          <button className="button primary" onClick={() => last ? dialog.current?.close() : setIndex(index + 1)}>
            {last ? 'Finish' : 'Next step'} <ArrowRight />
          </button>
        </div>
        <div className="resources">
          <a className="link" href={loanDesk + '/blob/main/docs/studio.md'} target="_blank" rel="noreferrer">Studio guide <ArrowUpRight /></a>
          <a className="link" href={loanDesk + '/blob/main/docs/architecture.md'} target="_blank" rel="noreferrer">Architecture <ArrowUpRight /></a>
          <a className="link" href={loanDesk + '/blob/main/backend/src/main/resources/processes/loan-origination.bpmn20.xml'} target="_blank" rel="noreferrer">BPMN file <ArrowUpRight /></a>
          <a className="link" href={loanDesk + '/blob/main/docs/api.md'} target="_blank" rel="noreferrer">REST API <ArrowUpRight /></a>
        </div>
      </div>
    </dialog>
  </>
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const shown = projects.filter(project => filter === 'All' || project.category === filter)
  return <section id="projects" className="section container" aria-labelledby="projects-heading">
    <div className="spread section-heading">
      <h2 id="projects-heading">Selected projects<span>.</span></h2>
      <div className="filters js" role="group" aria-label="Filter projects">
        {filters.map(label => <button key={label} aria-pressed={label === filter}
          onClick={() => setFilter(label)}>{label}</button>)}
      </div>
      <span className="sr-only" role="status">{shown.length} projects shown</span>
    </div>
    <div className="project-grid">
      {shown.map(project => <article key={project.title} id={project.url === loanDesk ? "loandesk" : undefined} className="project">
        <div className={'art ' + project.art} aria-hidden="true" />
        <div className="project-body">
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <ul className="tags" aria-label="Technologies">
            {project.stack.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
          <div className="project-links">
            {project.url === loanDesk && <>
              <a className="link" href={loanDemo + '#studio'} target="_blank" rel="noreferrer">Open studio <ArrowUpRight /></a>
              <LoanWalkthrough />
            </>}
            {project.url === lab && <a className="link" href="#case-study">Case study <ArrowRight /></a>}
            <a className="link source" href={project.url} target="_blank" rel="noreferrer" aria-label={'View ' + project.title + ' on GitHub'}>
              <Github /> GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
      </article>)}
    </div>
  </section>
}

export function CaseStudy() {
  return <section id="case-study" className="case section" aria-labelledby="case-heading">
    <div className="container split">
      <div>
        <p className="kicker">Engineering case study</p>
        <h2 id="case-heading">Spring Boot Rescue Lab<span>.</span></h2>
        <p>I broke an order API in six ways and tested each repair with JUnit and Testcontainers. All results come from controlled lab runs.</p>
        <a className="button primary" href="https://share.descript.com/view/UE3o6KA6BUO" target="_blank" rel="noreferrer">
          <Play /> Watch 3-minute demo
        </a>
        <div className="resources">
          {[
            ['Source', ''], ['Incidents', '/tree/main/incidents'],
            ['Architecture', '/blob/main/docs/ARCHITECTURE.md'],
            ['Brief', '/blob/main/docs/PORTFOLIO-CASE-STUDY.md'],
          ].map(([label, path]) => <a className="link" key={label} href={lab + path} target="_blank" rel="noreferrer">
            {label} <ArrowUpRight />
          </a>)}
        </div>
      </div>
      <div className="incidents">
        {incidents.map(({ title, problem, fix, result, report }, index) =>
          <details key={report}>
            <summary><span className="number">0{index + 1}</span>{title}<ChevronDown /></summary>
            <div>
              <p>{problem} {fix}</p>
              <p><strong>Result.</strong> {result}</p>
              <a className="link" href={lab + '/blob/main/incidents/' + report + '.md'} target="_blank" rel="noreferrer">
                Read incident report <ArrowUpRight />
              </a>
            </div>
          </details>)}
      </div>
    </div>
  </section>
}
