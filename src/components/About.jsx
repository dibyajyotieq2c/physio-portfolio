import { doctorData } from "../data/doctorData";

function About() {
  return (
    <>
      <section className="section section--cream" id="pathways">
        <div className="container">
          <p className="eyebrow">How {doctorData.name} can help</p>
          <h2>Three ways to start your recovery.</h2>
          <div className="pathway-grid">
            {doctorData.pathways.map((item) => (
              <article className="pathway-card" key={item.title}>
                <img src={item.image} alt="" />
                <div>
                  <span>{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a href="#contact">Explore →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats__grid">
          {doctorData.about.highlights.map((item) => (
            <article key={item.value}>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--cream" id="about">
        <div className="container about">
          <div className="about__media">
            <img src={doctorData.aboutImage} alt={`${doctorData.name}, ${doctorData.title}`} />
            <div className="about__caption">
              <small>Founder & Clinical Director</small>
              <strong>
                {doctorData.name}, {doctorData.credentials}
              </strong>
            </div>
          </div>
          <div className="about__copy">
            <p className="eyebrow">{doctorData.about.eyebrow}</p>
            <h2>{doctorData.about.heading}</h2>
            {doctorData.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <blockquote>
              “{doctorData.about.quote}”
              <cite>- {doctorData.name}, {doctorData.credentials}</cite>
            </blockquote>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
