import { useEffect, useState } from "react"
import "./navbar.scss"

const NAV_LINKS = [
  { href: "#about", label: "O nama" },
  { href: "#rooms", label: "Sobe" },
  { href: "#contact", label: "Kontakt" },
  { href: "#location", label: "Lokacija" },
]

/** Kalendar / rezervacije — cilj hash stranice. */
const CALENDAR_HREF = "#calendar"

const SECTION_IDS = ["home", "about", "rooms", "contact", "location"]

function activeFromHash() {
  if (typeof window === "undefined") return "home"
  const h = window.location.hash.replace(/^#/, "")
  return SECTION_IDS.includes(h) ? h : "home"
}

export default function Navbar({ calendarActive = false }) {
  const [activeId, setActiveId] = useState(activeFromHash)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onHash = () => {
      setActiveId(activeFromHash())
      setMobileOpen(false)
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false)
    }
    window.addEventListener("keydown", onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [mobileOpen])

  function closeMobile() {
    setMobileOpen(false)
  }

  useEffect(() => {
    if (calendarActive) return undefined
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean,
    )
    if (sections.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { root: null, rootMargin: "-42% 0px -42% 0px", threshold: [0, 0.1, 0.25] },
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [calendarActive])

  return (
    <header className="navbar">
      <div className="container navbar__shell">
        <div
          className={`navbar__mobile-backdrop${mobileOpen ? " navbar__mobile-backdrop--visible" : ""}`}
          aria-hidden={!mobileOpen}
          onClick={closeMobile}
        />

        <div className="navbar__pill">
          <a
            className="navbar__brand"
            href="#top"
            aria-label="Hills apartmani, početna stranica"
            onClick={(e) => {
              closeMobile()
              if (typeof window !== "undefined" && window.location.hash === "#calendar") {
                e.preventDefault()
                window.location.hash = ""
              }
            }}
          >
            Hills apartmani
          </a>

          <nav
            className="navbar__links navbar__links--desktop"
            aria-label="Glavna navigacija"
          >
            {NAV_LINKS.map(({ href, label }) => {
              const id = href.slice(1)
              const isActive = !calendarActive && activeId === id
              return (
                <a
                  key={href}
                  href={href}
                  className={`navbar__link${isActive ? " navbar__link--active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                </a>
              )
            })}
          </nav>

          <div className="navbar__actions">
            <a
              className={`navbar__cta${calendarActive ? " navbar__cta--active" : ""}`}
              href={CALENDAR_HREF}
              aria-current={calendarActive ? "page" : undefined}
              onClick={closeMobile}
              {...(CALENDAR_HREF.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              Kalendar
            </a>

            <button
              type="button"
              className={`navbar__burger${mobileOpen ? " navbar__burger--open" : ""}`}
              aria-expanded={mobileOpen}
              aria-controls="navbar-mobile-panel"
              aria-label={mobileOpen ? "Zatvori navigaciju" : "Otvori navigaciju"}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span className="navbar__burger-line" aria-hidden />
              <span className="navbar__burger-line" aria-hidden />
              <span className="navbar__burger-line" aria-hidden />
            </button>
          </div>
        </div>

        <div
          id="navbar-mobile-panel"
          className={`navbar__mobile-panel${mobileOpen ? " navbar__mobile-panel--open" : ""}`}
          role={mobileOpen ? "dialog" : undefined}
          aria-modal={mobileOpen ? true : undefined}
          aria-label="Mobilna navigacija"
          aria-hidden={!mobileOpen}
        >
          <nav className="navbar__mobile-links" aria-label="Sekcije stranice">
            {NAV_LINKS.map(({ href, label }) => {
              const id = href.slice(1)
              const isActive = !calendarActive && activeId === id
              return (
                <a
                  key={href}
                  href={href}
                  className={`navbar__mobile-link${isActive ? " navbar__mobile-link--active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={closeMobile}
                >
                  {label}
                </a>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}
