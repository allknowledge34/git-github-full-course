import { FiArrowRight, FiPlayCircle } from 'react-icons/fi';
import { HERO_STATS, UNIVERSITY_MEDIA } from '../data/universityData.js';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__media" aria-hidden="true">
        <img
          src={UNIVERSITY_MEDIA.heroCampus}
          alt=""
          width="1344"
          height="756"
          fetchPriority="high"
          className="hero__image"
        />
        <div className="hero__scrim" />
      </div>

      <div className="container hero__content">
        <div className="hero__copy">
          <p className="hero__badge">Est. 1892 &middot; Fall 2027 Admissions Open</p>
          <h1 id="main-content" tabIndex={-1} className="hero__title">
            Shaping Curious Minds for a Changing World
          </h1>
          <p className="hero__subtitle">
            Northfield University unites rigorous scholarship, hands-on
            research, and a tight-knit residential community on a historic green
            campus.
          </p>
          <div className="hero__actions">
            <a href="#admissions" className="btn btn--gold">
              Start Your Application
              <FiArrowRight aria-hidden="true" />
            </a>
            <a href="#programs" className="btn btn--outline-light">
              <FiPlayCircle aria-hidden="true" />
              Explore Programs
            </a>
          </div>
        </div>
      </div>

      <div className="hero__stats-band">
        <div className="container">
          <ul className="hero__stats" aria-label="University key figures">
            {HERO_STATS.map((stat) => (
              <li key={stat.label} className="hero__stat">
                <span className="hero__stat-value">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
