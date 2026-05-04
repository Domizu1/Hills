import { useCallback, useId, useMemo, useState } from "react"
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

export default function CalendarPage() {
  const uid = useId()
  const calendarLabelId = `${uid}-cal-label`
  const liveId = `${uid}-live`

  const today = useMemo(() => startOfDay(new Date()), [])
  const [view, setView] = useState(() => {
    const n = new Date()
    return { year: n.getFullYear(), month: n.getMonth() }
  })
  const [rangeStart, setRangeStart] = useState(null)
  const [rangeEnd, setRangeEnd] = useState(null)

  const cells = useMemo(
    () => buildMonthCells(view.year, view.month),
    [view.year, view.month],
  )

  const selectDay = useCallback(
    (day) => {
      if (!day || startOfDay(day) < today) return
      if (!rangeStart || (rangeStart && rangeEnd)) {
        setRangeStart(day)
        setRangeEnd(null)
        return
      }
      if (sameDay(day, rangeStart)) {
        setRangeEnd(null)
        return
      }
      if (startOfDay(day) < startOfDay(rangeStart)) {
        setRangeStart(day)
        setRangeEnd(null)
        return
      }
      setRangeEnd(day)
    },
    [rangeStart, rangeEnd, today],
  )

  const goMonth = (delta) => {
    setView((v) => {
      const d = new Date(v.year, v.month + delta, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })
  }

  const liveMessage = useMemo(() => {
    if (!rangeStart) return "Nije izabran datum."
    if (!rangeEnd)
      return `Dolazak ${rangeStart.toLocaleDateString("sr-Latn")}. Izaberite odlazak.`
    return `Izabrano od ${rangeStart.toLocaleDateString("sr-Latn")} do ${rangeEnd.toLocaleDateString("sr-Latn")}.`
  }, [rangeStart, rangeEnd])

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
              <p className="calendarPage__calendarLabel" id={calendarLabelId}>
                Izaberite datum dolaska i odlaska
              </p>
              <div
                className="calendarWidget"
                role="application"
                aria-label="Kalendar za izbor boravka"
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
    </div>
  )
}
