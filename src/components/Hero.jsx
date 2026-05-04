import "./hero.scss"

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero__kicker">Hills apartmani</div>
        <h1 className="hero__title">Dođite kao gost, otiđite kao prijatelj</h1>
        <p className="hero__subtitle">
          Udoban smeštaj, miran pogled i toplina dočeka—sve u znaku udobnosti,
          prirode i lepih uspomena.
        </p>

        <div className="hero__actions">
          <span className="hero__btn-wrap">
            <a className="button button--primary" href="#rooms">
              <div className="button__line"></div>
              <div className="button__line"></div>
              <span className="button__text">Naše sobe</span>
              <div className="button__drow1"></div>
              <div className="button__drow2"></div>
            </a>
          </span>

          <span className="hero__btn-wrap">
            <a className="button button--secondary" href="#about">
              <div className="button__line"></div>
              <div className="button__line"></div>
              <span className="button__text">O nama</span>
              <div className="button__drow1"></div>
              <div className="button__drow2"></div>
            </a>
          </span>
        </div>
      </div>
    </section>
  )
}
