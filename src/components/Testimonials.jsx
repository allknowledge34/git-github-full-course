import { TESTIMONIALS } from '../data/universityData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import SectionHeading from './SectionHeading.jsx';
import './Testimonials.css';

export default function Testimonials() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="testimonials" className="section section--ivory">
      <div
        ref={sectionRef}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <SectionHeading
          eyebrow="Student Voices"
          title="Stories from the Northfield Community"
          subtitle="Hear from undergraduates, researchers, and alumni shaping careers across technology, policy, and healthcare."
          align="center"
        />

        <ul className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <li key={item.id} className="testimonial-card card">
              <figure className="testimonial-card__figure">
                <span className="testimonial-card__mark" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="testimonial-card__quote">
                  {item.quote}
                </blockquote>
                <figcaption className="testimonial-card__author">
                  <span className="testimonial-card__avatar" aria-hidden="true">
                    {item.initials}
                  </span>
                  <div>
                    <p className="testimonial-card__name">{item.name}</p>
                    <p className="testimonial-card__program">{item.program}</p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
