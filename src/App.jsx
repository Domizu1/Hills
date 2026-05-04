

import { useEffect, useState } from "react"
import Navbar from "./layout/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Rooms from "./components/Rooms.jsx"
import AboutUs from "./components/AboutUs.jsx"
import Footer from "./layout/Footer.jsx"
import Location from "./components/Location.jsx"
import CalendarPage from "./pages/CalendarPage.jsx"

function readHash() {
  if (typeof window === "undefined") return ""
  return window.location.hash
}

function App() {
  const [hash, setHash] = useState(readHash)

  useEffect(() => {
    const onHash = () => setHash(readHash())
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  const showCalendar = hash === "#calendar"

  useEffect(() => {
    if (showCalendar) window.scrollTo(0, 0)
  }, [showCalendar])

  return (
    <div className="page" id="top">
      <Navbar calendarActive={showCalendar} />
      <main>
        {showCalendar ? (
          <CalendarPage />
        ) : (
          <>
            <Hero />
            <AboutUs />
            <Rooms />
            <Location />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App
