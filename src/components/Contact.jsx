import { useState } from "react";
import { doctorData } from "../data/doctorData";

function Contact() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <section className="section section--cream" id="contact">
      <div className="container">
        <p className="eyebrow">Visit the clinic</p>
        <h2>Find the practice and get in touch.</h2>
        <p className="section__lead section__lead--dark">
          This website is for advertising and information. Appointments are arranged directly with the clinic by phone or WhatsApp.
        </p>

        <div className="contact">
          <div className="contact__card">
            <ul>
              <li>
                <span>Phone</span>
                <a href={doctorData.phoneHref}>{doctorData.phone}</a>
              </li>
              <li>
                <span>WhatsApp</span>
                <a href={doctorData.whatsappHref} target="_blank" rel="noreferrer">
                  Message the clinic
                </a>
              </li>
              <li>
                <span>Email</span>
                <a href={doctorData.emailHref}>{doctorData.email}</a>
              </li>
              <li>
                <span>Address</span>
                <strong>{doctorData.address}</strong>
              </li>
            </ul>
            <div className="hours">
              {doctorData.hours.map((item) => (
                <div key={item.day}>
                  <span>{item.day}</span>
                  <strong>{item.time}</strong>
                </div>
              ))}
            </div>
            <div className="hero__actions">
              <a className="btn btn--gold" href={doctorData.phoneHref}>
                Call now ↗
              </a>
              <a
                className="btn btn--outline"
                href={doctorData.whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div className="contact__map">
            <iframe
              title="Clinic location map"
              src={doctorData.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="faq">
          <h2>Frequently asked questions</h2>
          {doctorData.faqs.map((item, index) => {
            const isOpen = openFaq === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article key={item.question} className={isOpen ? "is-open" : ""}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleFaq(index)}
                >
                  <span>{item.question}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </button>
                <p id={answerId} hidden={!isOpen}>
                  {item.answer}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;
