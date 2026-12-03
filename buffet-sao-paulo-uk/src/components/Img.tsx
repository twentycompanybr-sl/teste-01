import type { ImgHTMLAttributes } from 'react';
import { src, srcSet, type Photo } from '../data/images';

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  photo: Photo;
  /** Atributo sizes do srcset — informe a largura real exibida para carregar o arquivo certo. */
  sizes?: string;
  priority?: boolean;
  /** Preenche o contêiner com object-fit: cover. */
  cover?: boolean;
}

/** Imagem responsiva (800/1600 px em WebP) com carregamento lento e dimensões para evitar saltos de layout. */
export function Img({ photo, sizes = '100vw', priority, cover, className = '', style, ...rest }: Props) {
  return (
    <img
      src={src(photo, 1600)}
      srcSet={srcSet(photo)}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? { fetchpriority: 'high' } : {})}
      className={`${cover ? 'h-full w-full object-cover' : 'h-auto w-full'} ${className}`}
      style={{ objectPosition: photo.focus, ...style }}
      {...rest}
    />
  );
}
