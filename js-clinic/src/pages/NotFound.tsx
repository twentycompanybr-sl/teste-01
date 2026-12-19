import { Link } from 'react-router-dom'
import { LogoMark } from '../components/Logo'
import { useSeo } from '../hooks/useSeo'

export default function NotFound() {
  useSeo({ title: 'Página não encontrada | JS Clinic', description: 'A página que você procura não foi encontrada.', path: '/404' })
  return (
    <section className="flex min-h-[85svh] items-center bg-espresso pt-28 pb-20 text-ivory">
      <div className="container-lux text-center">
        <LogoMark className="mx-auto h-24 text-gold" />
        <h1 className="display mt-10 text-5xl">Página não encontrada</h1>
        <p className="mt-5 text-sand/70">O conteúdo que você procura pode ter mudado de endereço.</p>
        <Link to="/" className="btn-gold mt-10">Voltar ao início</Link>
      </div>
    </section>
  )
}
