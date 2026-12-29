import {
  CAMPUS_EXPERIENCES,
  CAMPUS_LIFE_HIGHLIGHTS,
  UNIVERSITY_MEDIA,
} from '../data/universityData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import SectionHeading from './SectionHeading.jsx';
import './CampusLife.css';

export default function CampusLife() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="campus-life" className="section section--stone">
      <div
        ref={sectionRef}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <div className="campus-grid">
          <div className="campus-copy">
            <SectionHeading
              eyebrow="Campus Life"
              title="Where Lifelong Friendships Meet Intellectual Energy"
              subtitle="Life at Northfield extends far beyond lecture halls. Students gather across nine residential quads, student-run studios, outdoor trails, and evening cultural forums."
            />

            <ul className="campus-experiences">
              {CAMPUS_EXPERIENCES.map((item) => (
                <li key={item.title} className="campus-experience">
                  <h3 className="campus-experience__title">{item.title}</h3>
                  <p className="campus-experience__desc">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="campus-visual">
            <figure className="campus-figure">
              <img
                src={UNIVERSITY_MEDIA.campusLife}
                alt="Diverse Northfield University students smiling and discussing notebooks together on a sunny courtyard lawn"
                width="1152"
                height="864"
                loading="lazy"
                className="campus-figure__img"
              />
              <figcaption className="campus-figure__caption">
                Afternoon study circle on the historic South Quadrangle
              </figcaption>
            </figure>
          </div>
        </div>

        <ul className="campus-highlights" aria-label="Campus life statistics">
          {CAMPUS_LIFE_HIGHLIGHTS.map((stat) => (
            <li key={stat.label} className="campus-highlight">
              <span className="campus-highlight__value">{stat.value}</span>
              <span className="campus-highlight__label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
