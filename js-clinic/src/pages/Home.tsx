import Hero from '../sections/Hero'
import Clinic from '../sections/Clinic'
import Procedures from '../sections/Procedures'
import Results from '../sections/Results'
import Doctor from '../sections/Doctor'
import Experience from '../sections/Experience'
import Testimonials from '../sections/Testimonials'
import Booking from '../sections/Booking'
import Location from '../sections/Location'
import { useReveal } from '../hooks/useReveal'
import { useSeo } from '../hooks/useSeo'

export default function Home() {
  useSeo({
    title: 'JS Clinic | Dra. Josiane Sales · Estética facial e do sorriso em Belo Horizonte',
    description:
      'JS Clinic, da Dra. Josiane Sales, em Belo Horizonte: harmonização facial, botox, gerenciamento de pele, clareamento a laser, facetas em resina e implantes. Agende sua avaliação.',
    path: '/',
  })
  useReveal()
  return (
    <>
      <Hero />
      <Clinic />
      <Procedures />
      <Results />
      <Doctor />
      <Experience />
      <Testimonials />
      <Booking />
      <Location />
    </>
  )
}
