import { About } from './components/About'
import { Clinic } from './components/Clinic'
import { ContactForm } from './components/ContactForm'
import { Faq } from './components/Faq'
import { FinalCta } from './components/FinalCta'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Location } from './components/Location'
import { Methods } from './components/Methods'
import { Procedures } from './components/Procedures'
import { Results } from './components/Results'
import { Testimonials } from './components/Testimonials'
import { Privacy } from './pages/Privacy'

export default function App() {
  const privacy = window.location.pathname.replace(/\/+$/, '') === '/politica-de-privacidade'
  const base = privacy ? '/' : ''

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-cocoa focus:px-4 focus:py-3 focus:text-ivory">
        Pular para o conteúdo
      </a>
      <Header base={base} />
      {privacy ? (
        <Privacy />
      ) : (
        <main id="conteudo">
          <Hero />
          <About />
          <Procedures />
          <Results />
          <Methods />
          <Gallery />
          <Testimonials />
          <Clinic />
          <Location />
          <ContactForm />
          <Faq />
          <FinalCta />
        </main>
      )}
      <Footer base={base} />
      <FloatingWhatsApp />
    </>
  )
}
