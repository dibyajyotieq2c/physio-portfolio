import { doctorData } from "../data/doctorData";

function Treatments() {
  return (
    <section className="section section--navy" id="treatments">
      <div className="container">
        <p className="eyebrow eyebrow--light">Treatments offered</p>
        <h2>Care matched to the way you move.</h2>
        <p className="section__lead">
          Sessions may combine hands-on therapy, guided exercise, and education. The mix is chosen after assessment and reviewed as progress is made.
        </p>
        <div className="treatment-grid">
          {doctorData.treatments.map((item) => (
            <article className="treatment-card" key={item.title}>
              <img src={item.image} alt="" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Treatments;
