export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) {
  const alignmentClass =
    align === 'center' ? 'section-heading section-heading--center' : 'section-heading';

  return (
    <div className={alignmentClass}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
