import { doctorData } from "../data/doctorData";

function Expertise() {
  return (
    <section className="section section--cream" id="expertise">
      <div className="container">
        <p className="eyebrow">Clinical focus</p>
        <h2>
          Three specialties.
          <br />
          Fourteen years of practice.
        </h2>
        <div className="specialty-grid">
          {doctorData.expertise.map((item) => (
            <article className="specialty-card" key={item.title}>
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

export default Expertise;
