import woodsBg from "../assets/images/woods.webp"
import "./location.scss"

/* Zamnite koordinate adresom objekta: Google Maps → desni klik → koordinate → paste ovde */
const MAP_LAT = "43.7294"
const MAP_LNG = "19.7111"
const MAP_ZOOM = "14"

function mapsEmbedSrc() {
    const q = encodeURIComponent(`${MAP_LAT},${MAP_LNG}`)
    return `https://maps.google.com/maps?q=${q}&hl=sr&z=${MAP_ZOOM}&output=embed`
}

function mapsDirectionsHref() {
    const dest = encodeURIComponent(`${MAP_LAT},${MAP_LNG}`)
    return `https://www.google.com/maps/dir/?api=1&destination=${dest}`
}

export default function Location() {
    return (
        <section
            className="section location"
            id="location"
            aria-labelledby="location-heading"
            style={{ "--location-bg-image": `url(${woodsBg})` }}
        >
            <div className="container location__inner">
                <div className="location__panel">
                    <header className="location__intro">
                        <h2 id="location-heading" className="location__title">
                            Lokacija
                        </h2>
                        <p className="location__lede">
                            Miran ambijent, lako stizanje kolima ili organizovanim dolaskom—na
                            mapi pogled na okolinu kao orijentaciju; tačnu adresu i uputstva
                            prilažemo pri potvrdi boravka.
                        </p>
                    </header>

                    <div className="location__mapShell">
                        <iframe
                            className="location__map"
                            title="Mapa do Hills apartmana"
                            src={mapsEmbedSrc()}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                    </div>

                    <div className="location__ctaRow">
                        <a
                            className="location__directions"
                            href={mapsDirectionsHref()}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Navigacija u Google mapama
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
