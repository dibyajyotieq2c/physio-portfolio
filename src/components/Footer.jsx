import { doctorData } from "../data/doctorData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__cta">
        <div>
          <p className="eyebrow eyebrow--light">Speak with the clinic</p>
          <h2>Call {doctorData.name}.</h2>
          <p>Clinic visits are arranged directly by phone or WhatsApp. This website does not take bookings.</p>
        </div>
        <a className="btn btn--gold" href={doctorData.phoneHref}>
          Call now ↗
        </a>
      </div>
      <div className="container footer__grid">
        <div>
          <strong>
            {doctorData.name} {doctorData.credentials}
          </strong>
          <p>
            Evidence-based physiotherapy in {doctorData.city}. {doctorData.yearsExperience} years of clinical experience.
          </p>
        </div>
        <div>
          <strong>Navigate</strong>
          {doctorData.navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div>
          <strong>Contact</strong>
          <a href={doctorData.phoneHref}>{doctorData.phone}</a>
          <a href={doctorData.emailHref}>{doctorData.email}</a>
          {doctorData.social.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </div>
      <div className="container footer__base">
        <p>
          © {year} {doctorData.name} {doctorData.credentials} & {doctorData.clinicName}. Advertising website only.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
