import { doctorData } from "../data/doctorData";

function Hero() {
  return (
    <section className="hero" id="home">
      <div
        className="hero__media"
        style={{ backgroundImage: `url(${doctorData.heroImage})` }}
      />
      <div className="hero__grid" aria-hidden="true" />
      <div className="container hero__content">
        <h1>
          {doctorData.heroTitle}
          <em>{doctorData.city}.</em>
        </h1>
        <p className="hero__tagline">
          {doctorData.tagline} <strong>{doctorData.taglineAccent}</strong>
        </p>
        <p className="hero__summary">{doctorData.heroSummary}</p>
        <div className="hero__note">
          <p>Assessed and treated with a clear plan from the first visit — no rushed, one-size-fits-all routine.</p>
          <span>Same-week clinic slots usually available</span>
        </div>
        <div className="hero__actions">
          <a className="btn btn--teal" href={doctorData.phoneHref}>
            Call the clinic →
          </a>
          <a
            className="btn btn--ghost"
            href={doctorData.whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp the clinic
          </a>
        </div>
        <p className="hero__footnote">
          A physiotherapy practice for advertising and information. Visits are arranged directly with the clinic, not through this website.
        </p>
      </div>
    </section>
  );
}

export default Hero;
