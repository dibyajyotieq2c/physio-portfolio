import { doctorData } from "../data/doctorData";

function Gallery() {
  return (
    <section className="section section--cream" id="gallery">
      <div className="container">
        <p className="eyebrow">Clinic gallery</p>
        <h2>A calm setting for focused rehabilitation.</h2>
        <div className="gallery-grid">
          {doctorData.gallery.map((item) => (
            <figure key={item.title}>
              <img src={item.image} alt={item.title} />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
