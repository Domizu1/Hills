import { useEffect, useId, useRef } from "react"
import "./reservation-modal.scss"

/** Izmenite po potrebi — isti podaci za oba apartmana. */
const PROPERTY_PHONE = "+381 60 000 0000"
const PROPERTY_EMAIL = "kontakt@hills-apartmani.com"
const PROPERTY_MAPS_URL = "https://www.google.com/maps?q=43.7294,19.7111"

export default function ReservationModal({
  open,
  onClose,
  apartmentLabel,
  dateFrom,
  dateTo,
}) {
  const titleId = useId()
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null

  const fromStr = dateFrom?.toLocaleDateString("sr-Latn") ?? ""
  const toStr = dateTo?.toLocaleDateString("sr-Latn") ?? ""
  const telHref = `tel:${PROPERTY_PHONE.replace(/[^\d+]/g, "")}`

  return (
    <div
      className="reservationModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        className="reservationModal__backdrop"
        aria-label="Zatvori"
        onClick={onClose}
      />
      <div className="reservationModal__panel">
        <button
          ref={closeRef}
          type="button"
          className="reservationModal__close"
          aria-label="Zatvori"
          onClick={onClose}
        >
          ×
        </button>
        <h2 className="reservationModal__title" id={titleId}>
          Kontakt za rezervaciju
        </h2>
        <p className="reservationModal__meta">
          <strong>{apartmentLabel}</strong>
          <br />
          <span className="reservationModal__dates">
            {fromStr} — {toStr}
          </span>
        </p>
        <p className="reservationModal__lead">
          Javite nam se da potvrdimo ovaj period — koristite podatke ispod.
        </p>
        <dl className="reservationModal__contact">
          <div className="reservationModal__row">
            <dt>Telefon / mobilni</dt>
            <dd>
              <a className="reservationModal__link" href={telHref}>
                {PROPERTY_PHONE}
              </a>
            </dd>
          </div>
          <div className="reservationModal__row">
            <dt>E-pošta</dt>
            <dd>
              <a
                className="reservationModal__link"
                href={`mailto:${PROPERTY_EMAIL}`}
              >
                {PROPERTY_EMAIL}
              </a>
            </dd>
          </div>
          <div className="reservationModal__row">
            <dt>Lokacija</dt>
            <dd>
              <a
                className="reservationModal__link"
                href={PROPERTY_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Otvori mapu
              </a>
            </dd>
          </div>
        </dl>
        <div className="reservationModal__actions">
          <button
            type="button"
            className="reservationModal__btn reservationModal__btn--primary"
            onClick={onClose}
          >
            Zatvori
          </button>
        </div>
      </div>
    </div>
  )
}
