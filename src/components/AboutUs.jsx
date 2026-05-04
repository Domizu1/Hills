import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import "./aboutUs.scss"
import mountainMark from "../assets/images/mountain.svg"
import imgAboutBg from "../assets/images/background.webp"
import imgSpa from "../assets/images/spa.webp"
import imgPool from "../assets/images/pool.webp"
import imgHike from "../assets/images/hike.webp"

const COLUMNS = [
  {
    id: "occasions",
    title: "Spa",
    image: imgSpa,
    imageAlt: "Spa i wellness u Hills apartmanima",
    body:
      "Wellness kutak posvećen opuštanju. Uživajte u sauni, miru i pogledu na okolinu—idealno posle dana u prirodi. Ovde usporavate, a tim je uvek spreman na pitanja o korišćenju objekta.",
  },
  {
    id: "adventure",
    title: "Bazen",
    image: imgPool,
    imageAlt: "Bazen uz smeštaj u Hills apartmanima",
    body:
      "Bazen uz objekat nudi osveženje tokom cele godine: prijatna voda, diskretan ambijent i trenutak mira tokom dana. Leti posebno prija posle šetnji, a u ostalim mesecima pruža prijatne trenutke i miran pogled ka brdima.",
  },
  {
    id: "wellness",
    title: "Planinarenje",
    image: imgHike,
    imageAlt: "Pešačke staze u okolini smeštaja",
    body:
      "Lokalne pešačke staze, mirna šetnja kroz prirodu i umereni usponi do vidikovaca nalaze se u neposrednoj blizini. Preporučujemo rana jutra u miru, ili kratke izlete pre zalaska—povratak u smeštaj uvek prija posle dana na svezem vazduhu.",
  },
]

function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export default function AboutUs() {
  const [openId, setOpenId] = useState(null)
  const [isShown, setIsShown] = useState(false)
  const closeBtnRef = useRef(null)
  const titleId = useId()
  const descId = useId()
  const active = openId ? COLUMNS.find((c) => c.id === openId) : null

  const requestClose = useCallback(() => {
    if (prefersReducedMotion()) {
      setIsShown(false)
      setOpenId(null)
      return
    }
    setIsShown(false)
  }, [])

  const openModal = useCallback((id) => {
    setOpenId(id)
    if (prefersReducedMotion()) {
      setIsShown(true)
      return
    }
    setIsShown(false)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsShown(true))
    })
  }, [])

  const handleOverlayTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return
    if (e.propertyName !== "opacity") return
    if (e.currentTarget.classList.contains("aboutModal--show")) return
    setOpenId(null)
  }

  useEffect(() => {
    if (!openId) return
    const onKey = (e) => {
      if (e.key === "Escape") requestClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [openId, requestClose])

  useEffect(() => {
    if (!openId || !isShown) return
    const t = setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true })
    }, 0)
    return () => clearTimeout(t)
  }, [openId, isShown])

  return (
    <section
      className="section about"
      id="about"
      aria-label="Ponuda i sadržaji"
      style={{
        "--about-section-bg": `url("${imgAboutBg}")`,
        "--about-section-bg-mobile": `url("${imgHike}")`,
      }}
    >
      <div className="about__intro">
        <img
          className="about__logo"
          src={mountainMark}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <h2 className="about__heading">Nasleđe i mir među bregima</h2>
        <p className="about__lede">
          Hills nudi pažljivo uređen smeštaj, sa naglaskom na toplinu, prirodu
          i iskren gostoprimstvo. Bilo da dolazite na odmor, proslavljate
          trenutak s voljenima, ili vam treba mirna pauza—negujemo osećaj
          pripadanja i odmora, kao kod kuće, a ne u „još jednom apartmanu“.
        </p>
      </div>
      <div className="about__columns">
        {COLUMNS.map(({ id, title, image }) => (
          <article
            key={id}
            className="about__col"
            style={{ "--about-bg": `url("${image}")` }}
          >
            <div className="about__colInner">
              <h3 className="about__title">{title}</h3>
              <button
                type="button"
                className="about__cta"
                onClick={() => openModal(id)}
                aria-haspopup="dialog"
                aria-expanded={openId === id && isShown}
              >
                Više informacija
              </button>
            </div>
          </article>
        ))}
      </div>

      {active && (
        <div
          className={`aboutModal${isShown ? " aboutModal--show" : ""}`}
          role="presentation"
          onMouseDown={(e) => e.target === e.currentTarget && requestClose()}
          onTransitionEnd={handleOverlayTransitionEnd}
        >
          <div
            className="aboutModal__panel"
            role="dialog"
            aria-modal="true"
            id={`about-modal-${openId}`}
            aria-labelledby={titleId}
            aria-describedby={descId}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="aboutModal__close"
              onClick={requestClose}
              aria-label="Zatvori"
            >
              ×
            </button>
            <div className="aboutModal__body">
              <div className="aboutModal__media">
                <img
                  className="aboutModal__img"
                  src={active.image}
                  alt={active.imageAlt}
                />
              </div>
              <div className="aboutModal__content">
                <h2 className="aboutModal__title" id={titleId}>
                  {active.title}
                </h2>
                <p className="aboutModal__text" id={descId}>
                  {active.body}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
