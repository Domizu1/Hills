import "./footer.scss"

/** Zameni vlastitim adresama ako treba. */
const CONTACT_EMAIL = "kontakt@hills-apartmani.com"
const INSTAGRAM_URL = "https://www.instagram.com/"

export default function Footer() {
  const year = new Date().getFullYear()
  const mailHref = `mailto:${CONTACT_EMAIL}`

  return (
    <footer className="siteFooter" id="contact">
      <div className="container siteFooter__shell">
        <div className="siteFooter__brand">
          <a className="siteFooter__title" href="#top">
            Hills apartmani
          </a>
          <p className="siteFooter__rights">
            © {year} Hills apartmani. Sva prava zadržana.
          </p>
        </div>

        <div className="siteFooter__aside">
          <nav
            className="siteFooter__links"
            aria-label="Footer veze"
          >
            <a
              className="siteFooter__link siteFooter__link--email"
              href={mailHref}
            >
              {CONTACT_EMAIL}
            </a>
            <span className="siteFooter__dot" aria-hidden="true">
              ·
            </span>
            <a
              className="siteFooter__link"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <span className="siteFooter__dot" aria-hidden="true">
              ·
            </span>
            <a className="siteFooter__link" href="#calendar">
              Rezervacije
            </a>
          </nav>

          <div className="siteFooter__icons">
            <a
              className="siteFooter__iconBtn"
              href={mailHref}
              aria-label={`E-pošta: ${CONTACT_EMAIL}`}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                aria-hidden="true"
                className="siteFooter__glyph"
              >
                <path
                  fill="currentColor"
                  d="M4 6h16a2 2 0 0 1 2 2v.4l-10 5.62L2 8.41V8a2 2 0 0 1 2-2zm16 13H4a2 2 0 0 1-2-2V9.94l10 5.63 10-5.64V17a2 2 0 0 1-2 2z"
                />
              </svg>
            </a>
            <a
              className="siteFooter__iconBtn"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram (otvara novi prozor)"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                aria-hidden="true"
                className="siteFooter__glyph"
              >
                <path
                  fill="currentColor"
                  d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4A5.8 5.8 0 0 1 16.2 22H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.6m8.85 2.03A1.43 1.43 0 0 1 17.38 7.46 1.43 1.43 0 0 1 15.94 9a1.43 1.43 0 0 1-1.44-1.54 1.43 1.43 0 0 1 1.44-1.43zM12 7.54A4.46 4.46 0 0 1 16.46 12 4.46 4.46 0 0 1 12 16.46 4.46 4.46 0 0 1 7.54 12 4.46 4.46 0 0 1 12 7.54m0 2A2.41 2.41 0 0 0 9.58 12 2.41 2.41 0 0 0 12 14.43 2.41 2.41 0 0 0 14.43 12 2.41 2.41 0 0 0 12 9.54z"
                />
              </svg>
            </a>
            <a
              className="siteFooter__iconBtn"
              href="#calendar"
              aria-label="Kalendar rezervacija"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                aria-hidden="true"
                className="siteFooter__glyph"
              >
                <path
                  fill="currentColor"
                  d="M7 3a1 1 0 0 1 1 1v1h8V4a1 1 0 1 1 2 0v1h2a2 2 0 0 1 2 2v3H3V8a2 2 0 0 1 2-2h2V4a1 1 0 0 1 1-1zM3 12h18v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7zm4 4a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2H7zm6 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
