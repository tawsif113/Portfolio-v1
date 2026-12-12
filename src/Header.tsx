import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

const navigation = [
  ['top', 'Home'], ['projects', 'Projects'], ['experience', 'Experience'],
  ['capabilities', 'Skills'], ['background', 'About'],
]

function ThemeSwitch() {
  const [dark, setDark] = useState(false)
  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), [])
  function toggle() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setDark(!dark)
    try { localStorage.setItem('theme', next) } catch { /* Storage may be disabled. */ }
  }
  return <button className="icon-button js theme" onClick={toggle} aria-label="Dark mode" aria-pressed={dark}>
    {dark ? <Sun /> : <Moon />}
  </button>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('top')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id)!)
    const update = () => {
      const active = sections.filter(section => section.getBoundingClientRect().top <= 120).at(-1)
      setCurrent(active?.id ?? 'top')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!open) return
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    function outside(event: Event) {
      if (event.target instanceof Element && !event.target.closest('header')) setOpen(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  return <header>
    <div className="container header-inner">
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        <img src="assets/mark.svg" width="37" height="37" alt="" />
        Tawsif Rahman
      </a>
      <button className="icon-button js menu" aria-label={open ? 'Close menu' : 'Open menu'}
        ref={toggle} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
        {navigation.map(([id, label]) => <a key={id} href={'#' + id}
          aria-current={current === id ? 'location' : undefined} onClick={() => setOpen(false)}>
          {label}
        </a>)}
      </nav>
      <div className="tools">
        <ThemeSwitch />
        <a className="button contact" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight /></a>
      </div>
    </div>
  </header>
}
