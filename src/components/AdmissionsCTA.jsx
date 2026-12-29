import { useState } from 'react';
import { FiArrowRight, FiCalendar, FiCheckCircle } from 'react-icons/fi';
import { ADMISSION_DEADLINES, PROGRAMS } from '../data/universityData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import './AdmissionsCTA.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  program: PROGRAMS[0].title,
  message: '',
};

export default function AdmissionsCTA() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  const [sectionRef, isVisible] = useScrollReveal();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmittedName(trimmedName);
    setFormData(INITIAL_FORM);
  };

  return (
    <section id="admissions" className="section admissions-section">
      <div
        ref={sectionRef}
        className={`container admissions-grid reveal${isVisible ? ' is-visible' : ''}`}
      >
        <div className="admissions-copy">
          <p className="eyebrow">Admissions 2027</p>
          <h2 className="section-title">Begin Your Chapter at Northfield</h2>
          <p className="section-subtitle">
            Request a tailored viewbook, schedule a guided campus tour, or speak
            directly with an admissions counselor about financial aid and
            academic pathways.
          </p>

          <ul className="deadline-list" aria-label="Upcoming admission deadlines">
            {ADMISSION_DEADLINES.map((item) => (
              <li key={item.cycle} className="deadline-item">
                <FiCalendar className="deadline-item__icon" aria-hidden="true" />
                <div>
                  <span className="deadline-item__cycle">{item.cycle}</span>
                  <span className="deadline-item__date">{item.date}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="admissions-card">
          {submittedName ? (
            <div className="admissions-success" role="status" aria-live="polite">
              <FiCheckCircle className="admissions-success__icon" aria-hidden="true" />
              <h3 className="admissions-success__title">
                Inquiry Received, {submittedName}
              </h3>
              <p className="admissions-success__desc">
                Thank you for exploring Northfield University. This static demo
                does not transmit form data, so no personal information has been
                stored or emailed.
              </p>
              <button
                type="button"
                className="btn btn--outline-dark"
                onClick={() => setSubmittedName('')}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form
              className="admissions-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <h3 className="admissions-form__title">Request Information</h3>

              <div className="form-field">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Jordan Rivera"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="jordan@example.edu"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="program">Program of Interest</label>
                <select
                  id="program"
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                >
                  {PROGRAMS.map((prog) => (
                    <option key={prog.id} value={prog.title}>
                      {prog.degree} — {prog.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="message">Questions (Optional)</label>
                <textarea
                  id="message"
                  name="message"
                  rows="3"
                  placeholder="Ask about campus visits, scholarships, or transfer credits..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="btn btn--gold form-submit">
                Submit Request
                <FiArrowRight aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
