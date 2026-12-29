import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiClock, FiX } from 'react-icons/fi';
import { PROGRAM_CATEGORIES, PROGRAMS } from '../data/universityData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import SectionHeading from './SectionHeading.jsx';
import './Programs.css';

export default function Programs() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProgram, setSelectedProgram] = useState(null);
  const dialogRef = useRef(null);
  const [sectionRef, isVisible] = useScrollReveal();

  const filteredPrograms =
    activeCategory === 'All'
      ? PROGRAMS
      : PROGRAMS.filter((program) => program.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProgram) {
      if (typeof dialog.showModal === 'function' && !dialog.open) {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    } else if (dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [selectedProgram]);

  return (
    <section id="programs" className="section section--ivory">
      <div
        ref={sectionRef}
        className={`container reveal${isVisible ? ' is-visible' : ''}`}
      >
        <SectionHeading
          eyebrow="Academic Programs"
          title="Programs Designed for Depth and Impact"
          subtitle="Choose from undergraduate, graduate, and doctoral pathways taught by leading scholars across four colleges."
          align="center"
        />

        <div
          className="program-filters"
          role="group"
          aria-label="Filter academic programs by level"
        >
          {PROGRAM_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill${activeCategory === category ? ' is-active' : ''}`}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <ul className="programs-grid">
          {filteredPrograms.map((program) => (
            <li key={program.id} className="program-card card">
              <div className="program-card__meta">
                <span className="program-card__badge">{program.degree}</span>
                <span className="program-card__duration">
                  <FiClock aria-hidden="true" />
                  {program.duration}
                </span>
              </div>
              <p className="program-card__school">{program.school}</p>
              <h3 className="program-card__title">{program.title}</h3>
              <p className="program-card__summary">{program.summary}</p>
              <button
                type="button"
                className="program-card__action"
                onClick={() => setSelectedProgram(program)}
              >
                View curriculum highlights
                <FiArrowRight aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="program-dialog"
        aria-labelledby="program-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          setSelectedProgram(null);
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setSelectedProgram(null);
          }
        }}
      >
        {selectedProgram && (
          <div className="program-dialog__inner">
            <button
              type="button"
              className="program-dialog__close"
              aria-label="Close program details"
              onClick={() => setSelectedProgram(null)}
            >
              <FiX aria-hidden="true" />
            </button>
            <p className="program-dialog__meta">
              {selectedProgram.degree} &middot; {selectedProgram.duration}{' '}
              &middot; {selectedProgram.category}
            </p>
            <h2 id="program-dialog-title" className="program-dialog__title">
              {selectedProgram.title}
            </h2>
            <p className="program-dialog__school">{selectedProgram.school}</p>
            <p className="program-dialog__summary">{selectedProgram.summary}</p>

            <h3 className="program-dialog__subhead">Curriculum Highlights</h3>
            <ul className="program-dialog__list">
              {selectedProgram.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="program-dialog__careers">
              <strong>Typical Career Paths:</strong> {selectedProgram.careerPaths}
            </p>

            <div className="program-dialog__actions">
              <a
                href="#admissions"
                className="btn btn--primary"
                onClick={() => setSelectedProgram(null)}
              >
                Request Program Brochure
                <FiArrowRight aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn--outline-dark"
                onClick={() => setSelectedProgram(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
