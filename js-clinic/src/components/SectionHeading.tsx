import type { ReactNode } from 'react'

export default function SectionHeading({ eyebrow, title, intro, light = false, center = false }: { eyebrow: string; title: ReactNode; intro?: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <div className={`reveal max-w-3xl ${center ? 'mx-auto text-center [&_.eyebrow]:justify-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`display mt-6 text-[2.5rem] sm:text-5xl lg:text-[3.6rem] ${light ? 'text-ivory' : 'text-espresso'}`}>{title}</h2>
      {intro && <p className={`mt-6 max-w-xl text-[1.02rem] leading-relaxed ${center ? 'mx-auto' : ''} ${light ? 'text-sand/75' : 'text-espresso/70'}`}>{intro}</p>}
    </div>
  )
}
