import { useState } from "react";
import { doctorData } from "../data/doctorData";

const INITIAL_COUNT = 3;

function Expertise() {
  const [expanded, setExpanded] = useState(false);
  const visibleItems = expanded
    ? doctorData.expertise
    : doctorData.expertise.slice(0, INITIAL_COUNT);

  return (
    <section className="section section--cream" id="expertise">
      <div className="container">
        <div className="specialty-head">
          <div>
            <p className="eyebrow">Clinical focus</p>
            <h2>
              Specialised care.
              <br />
              Fourteen years of practice.
            </h2>
          </div>
          <button
            className="specialty-toggle"
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        </div>
        <div className="specialty-grid">
          {visibleItems.map((item) => (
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
