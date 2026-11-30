import type { CSSProperties } from 'react'
import type { Img } from '../content/site'
import { Camera } from './Icons'

type Props = {
  img: Img
  className?: string
  /** Mostra a imagem com prioridade (acima da dobra). */
  priority?: boolean
  sizes?: string
  /** Tom da moldura reservada. */
  tone?: 'light' | 'dark'
  imgClassName?: string
  imgStyle?: CSSProperties
}

/**
 * Exibe a fotografia oficial. Enquanto a foto não é fornecida, mostra
 * uma moldura reservada com a indicação da imagem esperada.
 */
export function Photo({ img, className = '', priority, sizes = '100vw', tone = 'light', imgClassName = '', imgStyle }: Props) {
  // o chamador pode posicionar a moldura (absolute/fixed); caso contrário, ela é relativa
  const pos = /(^|\s)(absolute|fixed)(\s|$)/.test(className) ? '' : 'relative'
  if (img.src) {
    return (
      <div className={`${pos} overflow-hidden bg-champagne ${className}`}>
        <img
          src={img.src}
          alt={img.alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          {...(priority ? { fetchPriority: 'high' as const } : {})}
          style={imgStyle}
          draggable={false}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    )
  }

  const dark = tone === 'dark'
  return (
    <div
      role="img"
      aria-label={`${img.alt} (fotografia a inserir)`}
      className={`${pos} overflow-hidden ${dark ? 'bg-cocoa-deep text-champagne/70' : 'bg-champagne text-cocoa/55'} ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: dark
            ? 'radial-gradient(120% 80% at 30% 20%, rgba(231,216,195,.16), transparent 60%), linear-gradient(160deg, #3b2b23 0%, #2a1e18 100%)'
            : 'radial-gradient(120% 80% at 30% 15%, rgba(255,255,255,.75), transparent 55%), linear-gradient(165deg, #efe3d2 0%, #e2cfb5 55%, #d6bf9f 100%)',
        }}
      />
      <div aria-hidden="true" className={`absolute inset-3 border sm:inset-4 ${dark ? 'border-champagne/15' : 'border-white/55'}`} />
      <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <Camera className="h-5 w-5 opacity-70" />
        <span className="max-w-[16rem] text-[0.6rem] font-semibold uppercase leading-relaxed tracking-[0.28em]">{img.slot}</span>
      </div>
    </div>
  )
}
