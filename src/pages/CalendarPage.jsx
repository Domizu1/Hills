import { useCallback, useId, useMemo, useState } from "react"
import ReservationModal from "../components/ReservationModal.jsx"
import imgInterior from "../assets/images/background.webp"
import "./calendar.scss"

const AMENITIES = [
  {
    id: "1",
    n: "01",
    title: "Wellness i bazen",
    desc: "Odmor uz vodu i miran ambijent u svakoj sezoni.",
    icon: "🛁",
  },
  {
    id: "2",
    n: "02",
    title: "Parking",
    desc: "Besplatan parking uz objekat za sve goste.",
    icon: "🅿️",
  },
  {
    id: "3",
    n: "03",
    title: "Potpuno opremljen",
    desc: "Kuhinja, posteljina i sve što vam treba za boravak.",
    icon: "🏠",
  },
  {
    id: "4",
    n: "04",
    title: "Brzi Wi‑Fi",
    desc: "Stabilna mreža za rad i uživanje u sadržajima.",
    icon: "📶",
  },
  {
    id: "5",
    n: "05",
    title: "Terasa i pogled",
    desc: "Jutarnja kafa i zalasci uz prijatnu atmosferu.",
    icon: "🌿",
  },
  {
    id: "6",
    n: "06",
    title: "Klima i grejanje",
    desc: "Prijatna temperatura bez obzira na vreme napolju.",
    icon: "❄️",
  },
  {
    id: "7",
    n: "07",
    title: "Porodičan smeštaj",
    desc: "Prostor za zajedničko vreme i miran san.",
    icon: "👨‍👩‍👧",
  },
  {
    id: "8",
    n: "08",
    title: "Miran položaj",
    desc: "Blizu prirode, daleko od gradske gužve.",
    icon: "⛰️",
  },
]

const MONTHS_SR = [
  "Januar",
  "Februar",
  "Mart",
  "April",
  "Maj",
  "Jun",
  "Jul",
  "Avgust",
  "Septembar",
  "Oktobar",
  "Novembar",
  "Decembar",
]

const WEEKDAYS_SR = ["Pon", "Uto", "Sre", "Čet", "Pet", "Sub", "Ned"]

function startOfDay(d) {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}

function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function isBetween(day, start, end) {
  const t = startOfDay(day).getTime()
  return t > startOfDay(start).getTime() && t < startOfDay(end).getTime()
}

function buildMonthCells(year, monthIndex) {
  const first = new Date(year, monthIndex, 1)
  const lastDay = new Date(year, monthIndex + 1, 0).getDate()
  const mondayIndex = (first.getDay() + 6) % 7
  const cells = []
  for (let i = 0; i < mondayIndex; i += 1) cells.push(null)
  for (let d = 1; d <= lastDay; d += 1) {
    cells.push(new Date(year, monthIndex, d))
  }
  while (cells.length % 7 !== 0) cells.push(null)
  while (cells.length < 42) cells.push(null)
  return cells
}

const ROOMS_FOR_CALENDAR = [
  { id: 1, label: "Apartman „Brdo“" },
  { id: 2, label: "Apartman „Dolina“" },
]

function createInitialRoomCalendars() {
  const n = new Date()
  const view = { year: n.getFullYear(), month: n.getMonth() }
  return {
    1: { view: { ...view }, rangeStart: null, rangeEnd: null },
    2: { view: { ...view }, rangeStart: null, rangeEnd: null },
  }
}

export default function CalendarPage() {
  const uid = useId()
  const calendarLabelId = `${uid}-cal-label`
  const liveId = `${uid}-live`
  const calendarPanelId = `${uid}-cal-panel`
  const reserveHintId = `${uid}-reserve-hint`

  const today = useMemo(() => startOfDay(new Date()), [])
  const [activeRoom, setActiveRoom] = useState(ROOMS_FOR_CALENDAR[0].id)
  const [byRoom, setByRoom] = useState(createInitialRoomCalendars)
  const [reservationOpen, setReservationOpen] = useState(false)
  const [pendingReservation, setPendingReservation] = useState(null)

  const { view, rangeStart, rangeEnd } = byRoom[activeRoom]

  const cells = useMemo(
    () => buildMonthCells(view.year, view.month),
    [view.year, view.month],
  )

  const selectDay = useCallback(
    (day) => {
      if (!day || startOfDay(day) < today) return
      setByRoom((prev) => {
        const cur = prev[activeRoom]
        let nextStart = cur.rangeStart
        let nextEnd = cur.rangeEnd
        if (!nextStart || (nextStart && nextEnd)) {
          nextStart = day
          nextEnd = null
        } else if (sameDay(day, nextStart)) {
          nextEnd = null
        } else if (startOfDay(day) < startOfDay(nextStart)) {
          nextStart = day
          nextEnd = null
        } else {
          nextEnd = day
        }
        return {
          ...prev,
          [activeRoom]: { ...cur, rangeStart: nextStart, rangeEnd: nextEnd },
        }
      })
    },
    [activeRoom, today],
  )

  const goMonth = (delta) => {
    setByRoom((prev) => {
      const cur = prev[activeRoom]
      const d = new Date(cur.view.year, cur.view.month + delta, 1)
      return {
        ...prev,
        [activeRoom]: {
          ...cur,
          view: { year: d.getFullYear(), month: d.getMonth() },
        },
      }
    })
  }

  const liveMessage = useMemo(() => {
    if (!rangeStart) return "Nije izabran datum."
    if (!rangeEnd)
      return `Dolazak ${rangeStart.toLocaleDateString("sr-Latn")}. Izaberite odlazak.`
    return `Izabrano od ${rangeStart.toLocaleDateString("sr-Latn")} do ${rangeEnd.toLocaleDateString("sr-Latn")}.`
  }, [rangeStart, rangeEnd])

  const activeRoomLabel =
    ROOMS_FOR_CALENDAR.find((r) => r.id === activeRoom)?.label ?? ""

  const canReserveActiveRoom = Boolean(rangeStart && rangeEnd)

  const handleOpenReservation = useCallback(() => {
    const from = byRoom[activeRoom]?.rangeStart
    const to = byRoom[activeRoom]?.rangeEnd
    if (!from || !to) return
    const label =
      ROOMS_FOR_CALENDAR.find((r) => r.id === activeRoom)?.label ?? ""
    setPendingReservation({ roomId: activeRoom, label, from, to })
    setReservationOpen(true)
  }, [activeRoom, byRoom])

  const handleCloseReservation = useCallback(() => {
    setReservationOpen(false)
    setPendingReservation(null)
  }, [])

  return (
    <div className="calendarPage">
      <section className="calendarPage__amenities" aria-labelledby="amenities-heading">
        <div className="container calendarPage__amenitiesInner">
          <header className="calendarPage__amenitiesHead">
            <div className="calendarPage__amenitiesLead">
              <p className="calendarPage__kicker">Više od običnog smeštaja</p>
              <h1 className="calendarPage__title" id="amenities-heading">
                Sadržaji prilagođeni svakom gostu
              </h1>
            </div>
          </header>

          <ul className="calendarPage__grid">
            {AMENITIES.map((a) => (
              <li key={a.id} className="calendarPage__card">
                <div className="calendarPage__cardTop">
                  <span className="calendarPage__cardIcon" aria-hidden="true">
                    {a.icon}
                  </span>
                  <span className="calendarPage__cardNum">{a.n}</span>
                </div>
                <h2 className="calendarPage__cardTitle">{a.title}</h2>
                <p className="calendarPage__cardDesc">{a.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="calendarPage__booking"
        aria-labelledby="booking-heading"
      >
        <div className="container calendarPage__bookingInner">
          <div className="calendarPage__bookingCol calendarPage__bookingCol--form">
            <p className="calendarPage__kicker calendarPage__kicker--onDark">
              Osigurajte svoje datume
            </p>
            <h2 className="calendarPage__title calendarPage__title--onDark" id="booking-heading">
              Spremni da rezervišete boravak?
            </h2>
            <p className="calendarPage__bookingLede">
              Izaberite željeni period boravka u kalendaru ispod.
            </p>

            <div className="calendarPage__calendarBlock">
              <div
                className="calendarPage__roomTabs"
                role="tablist"
                aria-label="Izaberite apartman za kalendar"
              >
                {ROOMS_FOR_CALENDAR.map((r) => {
                  const tabId = `${uid}-tab-room-${r.id}`
                  const selected = activeRoom === r.id
                  return (
                    <button
                      key={r.id}
                      id={tabId}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={calendarPanelId}
                      tabIndex={selected ? 0 : -1}
                      className={`calendarPage__roomTab${selected ? " calendarPage__roomTab--active" : ""}`}
                      onClick={() => setActiveRoom(r.id)}
                    >
                      {r.label}
                    </button>
                  )
                })}
              </div>

              <p className="calendarPage__calendarLabel" id={calendarLabelId}>
                <span className="calendarPage__calendarLabelIntro">
                  Izaberite datum dolaska i odlaska za{" "}
                </span>
                <span className="calendarPage__calendarLabelRoom">
                  {activeRoomLabel}
                </span>
              </p>
              <div
                id={calendarPanelId}
                role="tabpanel"
                aria-labelledby={`${uid}-tab-room-${activeRoom}`}
              >
                <div
                  key={activeRoom}
                  className="calendarWidget"
                  role="application"
                  aria-label={`Kalendar za izbor boravka — ${activeRoomLabel}`}
                  aria-describedby={calendarLabelId}
                >
                  <div className="calendarWidget__toolbar">
                    <button
                      type="button"
                      className="calendarWidget__nav"
                      aria-label={`Prethodni mesec, ${MONTHS_SR[(view.month + 11) % 12]}`}
                      onClick={() => goMonth(-1)}
                    >
                      <span aria-hidden="true">‹</span>
                    </button>
                    <h3 className="calendarWidget__month" aria-live="polite">
                      {MONTHS_SR[view.month]} {view.year}
                    </h3>
                    <button
                      type="button"
                      className="calendarWidget__nav"
                      aria-label={`Sledeći mesec, ${MONTHS_SR[(view.month + 1) % 12]}`}
                      onClick={() => goMonth(1)}
                    >
                      <span aria-hidden="true">›</span>
                    </button>
                  </div>

                  <div className="calendarWidget__weekdays" aria-hidden="true">
                    {WEEKDAYS_SR.map((w) => (
                      <span key={w}>{w}</span>
                    ))}
                  </div>

                  <div
                    className="calendarWidget__days"
                    role="grid"
                    aria-labelledby={calendarLabelId}
                  >
                    {cells.map((day, idx) => {
                      if (!day) {
                        return (
                          <span key={`empty-${idx}`} className="calendarWidget__daySpacer" />
                        )
                      }
                      const disabled = startOfDay(day) < today
                      const selStart =
                        rangeStart && sameDay(day, rangeStart)
                      const selEnd = rangeEnd && sameDay(day, rangeEnd)
                      const inRange =
                        rangeStart &&
                        rangeEnd &&
                        isBetween(day, rangeStart, rangeEnd)

                      let mods = ""
                      if (disabled) mods += " calendarWidget__day--muted"
                      if (selStart || selEnd) mods += " calendarWidget__day--edge"
                      if (inRange) mods += " calendarWidget__day--range"

                      return (
                        <button
                          key={`${view.year}-${view.month}-${day.getDate()}`}
                          type="button"
                          role="gridcell"
                          disabled={disabled}
                          className={`calendarWidget__day${mods}`}
                          aria-selected={Boolean(selStart || selEnd)}
                          onClick={() => selectDay(day)}
                        >
                          {day.getDate()}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="calendarPage__reserve">
                <button
                  type="button"
                  className="calendarPage__reserveBtn"
                  disabled={!canReserveActiveRoom}
                  onClick={handleOpenReservation}
                  aria-describedby={reserveHintId}
                  aria-label={
                    canReserveActiveRoom
                      ? `Rezervišite termin za ${activeRoomLabel}`
                      : `Prvo izaberite dolazak i odlazak za ${activeRoomLabel}`
                  }
                >
                  Rezervišite ovaj termin
                </button>
                <p id={reserveHintId} className="calendarPage__reserveHint">
                  {canReserveActiveRoom ? (
                    <>
                      Upit se odnosi isključivo na{" "}
                      <strong>{activeRoomLabel}</strong> u izabranom periodu —
                      drugi apartman ima svoj kalendar.
                    </>
                  ) : (
                    <>
                      Izaberite <strong>dolazak</strong> i <strong>odlazak</strong>{" "}
                      iznad za <strong>{activeRoomLabel}</strong>. Svaki apartman se
                      rezerviše posebno.
                    </>
                  )}
                </p>
              </div>
            </div>

            <p id={liveId} className="visuallyHidden" aria-live="polite">
              {liveMessage}
            </p>
          </div>

          <div className="calendarPage__bookingCol calendarPage__bookingCol--visual">
            <figure className="calendarPage__figure">
              <img
                src={imgInterior}
                alt="Prostor za odmor sa prozorima i prirodnim svetlom u Hills apartmanima"
                width={720}
                height={1080}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </section>

      <ReservationModal
        open={reservationOpen}
        onClose={handleCloseReservation}
        apartmentLabel={pendingReservation?.label ?? ""}
        dateFrom={pendingReservation?.from ?? null}
        dateTo={pendingReservation?.to ?? null}
      />
    </div>
  )
}
