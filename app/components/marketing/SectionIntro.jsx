export default function SectionIntro({
  eyebrow,
  title,
  description,
  className = '',
}) {
  return (
    <div className={`section-intro ${className}`.trim()}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
