import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import "./rooms.scss"
import imgRoomA from "../assets/images/spa.webp"
import imgRoomB from "../assets/images/pool.webp"
import imgHike from "../assets/images/hike.webp"
import imgHero from "../assets/images/background.webp"

function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

const ROOMS = [
  {
    id: "room-1",
    title: "Apartman „Brdo“",
    description:
      "Prostran dnevni deo, potpuno opremljena kuhinja i terasa s pogledom na bregove. Idealno za par ili malu porodicu—mir, udobnost i brzi pristup šetnjama.",
    image: imgRoomA,
    imageAlt: "Enterijer prvog apartmana Hills",
    ctaLabel: "Rezervišite termin",
    ctaHref: "#calendar",
    secondaryCta: { label: "Slike apartmana" },
    gallery: [
      { src: imgRoomA, alt: "Dnevni boravak apartmana Brdo" },
      { src: imgRoomB, alt: "Kupatilo i detalji apartmana Brdo" },
      { src: imgHike, alt: "Terasa i pogled apartmana Brdo" },
      { src: imgHero, alt: "Ambijent okoline smeštaja Brdo" },
    ],
  },
  {
    id: "room-2",
    title: "Apartman „Dolina“",
    description:
      "Topao ambijent, odvojena spavaća zona i pažljivo odabrani detalji. Tiha strana objekta, pogodna za duži boravak i potpuno opuštanje među brdima.",
    image: imgRoomB,
    imageAlt: "Enterijer drugog apartmana Hills",
    ctaLabel: "Rezervišite termin",
    ctaHref: "#calendar",
    secondaryCta: { label: "Slike apartmana" },
    gallery: [
      { src: imgRoomB, alt: "Spavaća soba apartmana Dolina" },
      { src: imgRoomA, alt: "Wellness kutak apartmana Dolina" },
      { src: imgHike, alt: "Ulaz i predprostor apartmana Dolina" },
      { src: imgHero, alt: "Pogled iz apartmana Dolina" },
    ],
  },
]

export default function Rooms() {
  const [galleryRoomId, setGalleryRoomId] = useState(null)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [galleryShown, setGalleryShown] = useState(false)
  const closeBtnRef = useRef(null)
  const titleId = useId()

  const activeRoom = galleryRoomId
    ? ROOMS.find((r) => r.id === galleryRoomId)
    : null
  const slides = activeRoom?.gallery ?? []
  const slide = slides[galleryIndex] ?? slides[0]

  const requestCloseGallery = useCallback(() => {
    if (prefersReducedMotion()) {
      setGalleryShown(false)
      setGalleryRoomId(null)
      return
    }
    setGalleryShown(false)
  }, [])

  const openGallery = useCallback((roomId) => {
    setGalleryRoomId(roomId)
    setGalleryIndex(0)
    if (prefersReducedMotion()) {
      setGalleryShown(true)
      return
    }
    setGalleryShown(false)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setGalleryShown(true))
    })
  }, [])

  const handleGalleryOverlayTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return
    if (e.propertyName !== "opacity") return
    if (e.currentTarget.classList.contains("roomsGallery--show")) return
    setGalleryRoomId(null)
  }

  const goPrev = useCallback(() => {
    setGalleryIndex((prev) => {
      const room = ROOMS.find((r) => r.id === galleryRoomId)
      const n = room?.gallery?.length ?? 1
      return (prev - 1 + n) % n
    })
  }, [galleryRoomId])

  const goNext = useCallback(() => {
    setGalleryIndex((prev) => {
      const room = ROOMS.find((r) => r.id === galleryRoomId)
      const n = room?.gallery?.length ?? 1
      return (prev + 1) % n
    })
  }, [galleryRoomId])

  useEffect(() => {
    if (!galleryRoomId) return
    const onKey = (e) => {
      if (e.key === "Escape") requestCloseGallery()
      if (e.key === "ArrowLeft") goPrev()
      if (e.key === "ArrowRight") goNext()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [galleryRoomId, requestCloseGallery, goPrev, goNext])

  useEffect(() => {
    if (!galleryRoomId || !galleryShown) return
    const t = setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true })
    }, 0)
    return () => clearTimeout(t)
  }, [galleryRoomId, galleryShown])

  return (
    <section className="section rooms" id="rooms" aria-label="Naše sobe">
      {ROOMS.map((room, index) => (
        <article
          key={room.id}
          className={`rooms__row${index % 2 ? " rooms__row--reverse" : ""}`}
        >
          <div
            className="rooms__media"
            style={{ "--rooms-bg": `url("${room.image}")` }}
            role="img"
            aria-label={room.imageAlt}
          />
          <div className="rooms__content">
            <h2 className="rooms__title">{room.title}</h2>
            <p className="rooms__text">{room.description}</p>
            <div className="rooms__actions">
              <a className="rooms__cta" href={room.ctaHref}>
                {room.ctaLabel}
              </a>
              {room.secondaryCta ? (
                <button
                  type="button"
                  className="rooms__cta"
                  onClick={() => openGallery(room.id)}
                  aria-haspopup="dialog"
                  aria-expanded={galleryRoomId === room.id && galleryShown}
                >
                  {room.secondaryCta.label}
                </button>
              ) : null}
            </div>
          </div>
        </article>
      ))}

      {activeRoom && slides.length > 0 ? (
        <div
          className={`roomsGallery${galleryShown ? " roomsGallery--show" : ""}`}
          role="presentation"
          onMouseDown={(e) =>
            e.target === e.currentTarget && requestCloseGallery()
          }
          onTransitionEnd={handleGalleryOverlayTransitionEnd}
        >
          <div
            className="roomsGallery__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="roomsGallery__close"
              onClick={requestCloseGallery}
              aria-label="Zatvori galeriju"
            >
              ×
            </button>
            <h2 className="roomsGallery__heading" id={titleId}>
              Galerija — {activeRoom.title}
            </h2>
            <div className="roomsGallery__stage">
              {slides.length > 1 ? (
                <button
                  type="button"
                  className="roomsGallery__nav roomsGallery__nav--prev"
                  onClick={goPrev}
                  aria-label="Prethodna slika"
                >
                  ‹
                </button>
              ) : null}
              <div className="roomsGallery__frame">
                <img
                  className="roomsGallery__img"
                  src={slide.src}
                  alt={slide.alt}
                  key={`${galleryRoomId}-${galleryIndex}`}
                />
              </div>
              {slides.length > 1 ? (
                <button
                  type="button"
                  className="roomsGallery__nav roomsGallery__nav--next"
                  onClick={goNext}
                  aria-label="Sledeća slika"
                >
                  ›
                </button>
              ) : null}
            </div>
            {slides.length > 1 ? (
              <p className="roomsGallery__counter" aria-live="polite">
                {galleryIndex + 1} / {slides.length}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  )
}
