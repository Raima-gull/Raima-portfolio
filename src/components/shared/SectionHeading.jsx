export function SectionHeading({
    number,
    eyebrow,
    title,
    light = false,
    center = false,
  }) {
    return (
      <div className={`${light ? 'text-white' : 'text-[#2b2421]'} ${center ? 'text-center' : ''}`}>
        <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''} ${light ? 'text-[#c9a45c]' : 'text-[#082c31]'}`}>
          <span className="font-code text-sm font-medium tracking-wider">{number}</span>
          <span className="w-8 h-px bg-current opacity-50" />
          <span className="font-code text-xs uppercase tracking-[0.2em]">{eyebrow}</span>
        </div>
        <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.03em] ${light ? 'text-white' : 'text-[#2b2421]'}`}>
          {title}
        </h2>
      </div>
    );
  }