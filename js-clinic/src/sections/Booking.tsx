import { useState, type FormEvent } from 'react'
import { LogoMark } from '../components/Logo'
import { WhatsAppIcon } from '../components/Icons'
import { PROCEDURES } from '../data/content'
import { site, whatsappUrl } from '../config/site'

type Fields = { nome: string; telefone: string; procedimento: string; periodo: string; mensagem: string }
type Errors = Partial<Record<keyof Fields, string>>
const EMPTY: Fields = { nome: '', telefone: '', procedimento: '', periodo: '', mensagem: '' }

function maskPhone(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.nome.trim().length < 3) e.nome = 'Informe seu nome.'
  const digits = f.telefone.replace(/\D/g, '')
  if (digits.length < 10) e.telefone = 'Informe um telefone com DDD.'
  if (!f.procedimento) e.procedimento = 'Escolha um procedimento de interesse.'
  return e
}

const field = 'peer w-full rounded-xl border bg-transparent px-4 pt-6 pb-2.5 text-[0.95rem] text-ivory outline-none transition-colors placeholder:text-transparent focus:border-gold'
const label = 'pointer-events-none absolute top-2 left-4 text-[0.58rem] tracking-[0.26em] text-gold/90 uppercase'

export default function Booking() {
  const [f, setF] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const set = (k: keyof Fields, v: string) => { setF((p) => ({ ...p, [k]: v })); if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined })) }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate(f)
    setErrors(e)
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus()
      return
    }
    const msg = [
      `Olá! Conheci o site da ${site.name} e gostaria de agendar uma avaliação.`,
      ``,
      `Nome: ${f.nome.trim()}`,
      `Telefone: ${f.telefone}`,
      `Interesse: ${f.procedimento}`,
      f.periodo ? `Melhor período: ${f.periodo}` : null,
      f.mensagem.trim() ? `Mensagem: ${f.mensagem.trim()}` : null,
    ].filter((l) => l !== null).join('\n')
    window.open(whatsappUrl(msg), '_blank', 'noopener')
    setSent(true)
  }

  const border = (k: keyof Fields) => (errors[k] ? 'border-red-300/70' : 'border-ivory/15')

  return (
    <section id="agendar" className="relative isolate overflow-hidden bg-espresso py-24 text-ivory sm:py-32">
      <LogoMark className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[130%] text-gold/[0.04]" />
      <div className="container-lux grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="reveal eyebrow">Agendamento</p>
          <h2 className="reveal display mt-6 text-[2.6rem] uppercase sm:text-5xl lg:text-[3.6rem]">
            Seu próximo cuidado <em className="text-gold normal-case">começa aqui.</em>
          </h2>
          <p className="reveal mt-8 max-w-md text-[1.05rem] leading-relaxed text-sand/80">
            Agende sua avaliação e descubra as possibilidades de um atendimento pensado especialmente para você.
          </p>
          <div className="reveal mt-10">
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn-gold px-9">
              <WhatsAppIcon className="size-4" /> Agendar pelo WhatsApp
            </a>
          </div>
          <ol className="reveal mt-14 grid max-w-md gap-6 sm:grid-cols-3">
            {['Envie sua mensagem', 'Escolha o melhor horário', 'Viva a experiência'].map((s, i) => (
              <li key={s} className="border-t border-gold/30 pt-4">
                <span className="font-serif text-gold">0{i + 1}</span>
                <p className="mt-1 text-sm text-sand/75">{s}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="reveal reveal-d1 lg:col-span-6 lg:col-start-7">
          <form noValidate onSubmit={submit} className="rounded-3xl border border-gold/20 bg-coffee/60 p-6 backdrop-blur sm:p-10" aria-describedby="form-info">
            <p className="font-serif text-3xl font-light">Prefere que a gente organize?</p>
            <p id="form-info" className="mt-2 text-sm text-sand/65">Preencha os dados e sua mensagem chega pronta no WhatsApp da clínica.</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="relative sm:col-span-2">
                <input id="f-nome" name="nome" autoComplete="name" placeholder="Nome" value={f.nome} onChange={(e) => set('nome', e.target.value)} className={`${field} ${border('nome')}`} aria-invalid={!!errors.nome} aria-describedby={errors.nome ? 'e-nome' : undefined} />
                <label htmlFor="f-nome" className={label}>Nome completo *</label>
                {errors.nome && <p id="e-nome" className="mt-1.5 text-xs text-red-200">{errors.nome}</p>}
              </div>
              <div className="relative">
                <input id="f-telefone" name="telefone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Telefone" value={f.telefone} onChange={(e) => set('telefone', maskPhone(e.target.value))} className={`${field} ${border('telefone')}`} aria-invalid={!!errors.telefone} aria-describedby={errors.telefone ? 'e-telefone' : undefined} />
                <label htmlFor="f-telefone" className={label}>WhatsApp *</label>
                {errors.telefone && <p id="e-telefone" className="mt-1.5 text-xs text-red-200">{errors.telefone}</p>}
              </div>
              <div className="relative">
                <select id="f-periodo" name="periodo" value={f.periodo} onChange={(e) => set('periodo', e.target.value)} className={`${field} ${border('periodo')} appearance-none`}>
                  <option value="" className="bg-espresso">Sem preferência</option>
                  {['Manhã', 'Tarde', 'Noite'].map((o) => (<option key={o} className="bg-espresso">{o}</option>))}
                </select>
                <label htmlFor="f-periodo" className={label}>Melhor período</label>
              </div>
              <div className="relative sm:col-span-2">
                <select id="f-procedimento" name="procedimento" value={f.procedimento} onChange={(e) => set('procedimento', e.target.value)} className={`${field} ${border('procedimento')} appearance-none`} aria-invalid={!!errors.procedimento} aria-describedby={errors.procedimento ? 'e-procedimento' : undefined}>
                  <option value="" className="bg-espresso">Selecione</option>
                  {PROCEDURES.map((p) => (<option key={p.slug} className="bg-espresso">{p.name}</option>))}
                  <option className="bg-espresso">Ainda não sei, quero uma avaliação</option>
                </select>
                <label htmlFor="f-procedimento" className={label}>Procedimento de interesse *</label>
                {errors.procedimento && <p id="e-procedimento" className="mt-1.5 text-xs text-red-200">{errors.procedimento}</p>}
              </div>
              <div className="relative sm:col-span-2">
                <textarea id="f-mensagem" name="mensagem" rows={3} maxLength={600} placeholder="Mensagem" value={f.mensagem} onChange={(e) => set('mensagem', e.target.value)} className={`${field} ${border('mensagem')} resize-none`} />
                <label htmlFor="f-mensagem" className={label}>Mensagem (opcional)</label>
              </div>
            </div>
            <button type="submit" className="btn-gold mt-8 w-full">
              <WhatsAppIcon className="size-4" /> Enviar pelo WhatsApp
            </button>
            <p className="mt-4 text-center text-[0.7rem] text-sand/50" role="status">
              {sent ? 'Abrimos o WhatsApp com sua mensagem. É só tocar em enviar.' : 'Seus dados são usados apenas para o contato sobre o agendamento.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
