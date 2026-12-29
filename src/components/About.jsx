import { FiCheckCircle } from 'react-icons/fi';
import { ABOUT_PILLARS, UNIVERSITY_MEDIA } from '../data/universityData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import SectionHeading from './SectionHeading.jsx';
import './About.css';

export default function About() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section section--white">
      <div
        ref={sectionRef}
        className={`container about-grid reveal${isVisible ? ' is-visible' : ''}`}
      >
        <div className="about-media">
          <img
            src={UNIVERSITY_MEDIA.aboutLibrary}
            alt="Sunlit double-height reading room inside the Northfield Central Research Library"
            width="1152"
            height="864"
            loading="lazy"
            className="about-media__img"
          />
          <div className="about-media__badge">
            <span className="about-media__years">134</span>
            <span className="about-media__label">
              Years of Academic Excellence
            </span>
          </div>
        </div>

        <div className="about-copy">
          <SectionHeading
            eyebrow="About Northfield"
            title="A Tradition of Discovery, Built for Tomorrow"
            subtitle="Founded in 1892, Northfield University blends the depth of a research institution with the warmth and personal mentorship of a residential college."
          />

          <ul className="about-pillars">
            {ABOUT_PILLARS.map((pillar) => (
              <li key={pillar.title} className="about-pillar">
                <FiCheckCircle className="about-pillar__icon" aria-hidden="true" />
                <div>
                  <h3 className="about-pillar__title">{pillar.title}</h3>
                  <p className="about-pillar__desc">{pillar.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <a href="#programs" className="btn btn--primary about-cta">
            Explore Academic Schools
          </a>
        </div>
      </div>
    </section>
  );
}
