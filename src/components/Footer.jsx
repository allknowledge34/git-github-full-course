import { FaLinkedinIn, FaInstagram, FaYoutube } from 'react-icons/fa6';
import { CONTACT_DETAILS, FOOTER_COLUMNS } from '../data/universityData.js';
import './Footer.css';

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: FaLinkedinIn },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: FaInstagram },
  { label: 'YouTube', href: 'https://www.youtube.com', icon: FaYoutube },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#top" aria-label="Northfield University Home">
              <img
                src="/crest.svg"
                alt=""
                width="40"
                height="40"
                className="brand__crest"
              />
              <span className="brand__text">
                <span className="brand__name">Northfield</span>
                <span className="brand__sub">University</span>
              </span>
            </a>
            <p className="footer-brand__desc">
              Independent research and liberal arts education preparing
              thoughtful scholars and ethical leaders since 1892.
            </p>
            <address className="footer-address">
              {CONTACT_DETAILS.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <a href={`mailto:${CONTACT_DETAILS.email}`}>
                {CONTACT_DETAILS.email}
              </a>
            </address>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading} className="footer-col">
              <h3 className="footer-col__heading">{col.heading}</h3>
              <ul className="footer-col__list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-col__link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {currentYear} Northfield University (Fictional Showcase). All
            rights reserved.
          </p>
          <ul className="footer-socials" aria-label="Social media">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-social-link"
                    aria-label={`${item.label} (opens in a new tab)`}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
