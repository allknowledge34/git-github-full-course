import { FACILITIES } from '../data/universityData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import SectionHeading from './SectionHeading.jsx';
import './Facilities.css';

export default function Facilities() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="facilities" className="section section--white">
      <div
        ref={sectionRef}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <SectionHeading
          eyebrow="Campus Facilities"
          title="Purpose-Built Spaces for Research and Performance"
          subtitle="Modern laboratories, acoustically tuned halls, and collaborative libraries give students the tools to turn bold ideas into reality."
          align="center"
        />

        <ul className="facilities-grid">
          {FACILITIES.map((facility) => (
            <li key={facility.id} className="facility-card card">
              <div className="facility-card__media">
                <img
                  src={facility.image}
                  alt={facility.imageAlt}
                  width="1152"
                  height="864"
                  loading="lazy"
                  className="facility-card__img"
                />
                <span className="facility-card__tag">{facility.tag}</span>
              </div>
              <div className="facility-card__body">
                <h3 className="facility-card__title">{facility.name}</h3>
                <p className="facility-card__desc">{facility.description}</p>
                <ul className="facility-card__specs">
                  {facility.specs.map((spec) => (
                    <li key={spec} className="facility-card__spec">
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
