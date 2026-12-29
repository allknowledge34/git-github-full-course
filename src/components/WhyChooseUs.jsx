import { FiAward, FiCompass, FiTrendingUp, FiUsers } from 'react-icons/fi';
import { WHY_CHOOSE_US } from '../data/universityData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import SectionHeading from './SectionHeading.jsx';
import './WhyChooseUs.css';

const ICONS = {
  faculty: FiUsers,
  research: FiCompass,
  careers: FiTrendingUp,
  aid: FiAward,
};

export default function WhyChooseUs() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="why-choose-us" className="section section--navy">
      <div
        ref={sectionRef}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <SectionHeading
          eyebrow="Why Choose Northfield"
          title="An Education That Balances Rigor and Belonging"
          subtitle="Every resource on campus—from endowed research grants to small seminar rooms—is built around student growth."
          align="center"
        />

        <ul className="reasons-grid">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li key={item.id} className="reason-card">
                <div className="reason-card__icon" aria-hidden="true">
                  <Icon />
                </div>
                <h3 className="reason-card__title">{item.title}</h3>
                <p className="reason-card__desc">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
