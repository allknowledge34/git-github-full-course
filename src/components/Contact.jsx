import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { CONTACT_DETAILS } from '../data/universityData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import SectionHeading from './SectionHeading.jsx';
import './Contact.css';

export default function Contact() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="contact" className="section section--white">
      <div
        ref={sectionRef}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <SectionHeading
          eyebrow="Contact & Visit"
          title="Connect with Our Admissions Office"
          subtitle="Whether you are planning an on-campus visit or exploring scholarship options, our team is ready to help."
          align="center"
        />

        <ul className="contact-grid">
          <li className="contact-card">
            <span className="contact-card__icon" aria-hidden="true">
              <FiMapPin />
            </span>
            <h3 className="contact-card__title">Campus Address</h3>
            <p className="contact-card__text">
              {CONTACT_DETAILS.addressLines.map((line, index) => (
                <span key={line}>
                  {line}
                  {index === 0 && <br />}
                </span>
              ))}
            </p>
          </li>

          <li className="contact-card">
            <span className="contact-card__icon" aria-hidden="true">
              <FiPhone />
            </span>
            <h3 className="contact-card__title">Telephone</h3>
            <p className="contact-card__text">
              <a href="tel:+18025550194">{CONTACT_DETAILS.phone}</a>
            </p>
          </li>

          <li className="contact-card">
            <span className="contact-card__icon" aria-hidden="true">
              <FiMail />
            </span>
            <h3 className="contact-card__title">Email</h3>
            <p className="contact-card__text">
              <a href={`mailto:${CONTACT_DETAILS.email}`}>
                {CONTACT_DETAILS.email}
              </a>
            </p>
          </li>

          <li className="contact-card">
            <span className="contact-card__icon" aria-hidden="true">
              <FiClock />
            </span>
            <h3 className="contact-card__title">Office Hours</h3>
            <p className="contact-card__text">{CONTACT_DETAILS.hours}</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
