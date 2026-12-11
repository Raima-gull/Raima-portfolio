export function SectionHeading({ eyebrow, title, tone = 'dark' }) {
  return (
    <div className={`section-heading section-heading-${tone}`}>
      <p className="eyebrow section-eyebrow font-mono">{eyebrow}</p>
      <h2 className="section-title font-serif text-balance">{title}</h2>
    </div>
  )
}
