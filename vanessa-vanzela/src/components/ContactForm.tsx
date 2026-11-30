import { useState, type FormEvent } from 'react'
import { links, procedures } from '../content/site'
import { Button } from './Button'
import { WhatsApp } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type Fields = { nome: string; telefone: string; email: string; interesse: string; mensagem: string; consentimento: boolean; empresa: string }
type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = { nome: '', telefone: '', email: '', interesse: '', mensagem: '', consentimento: false, empresa: '' }

function maskPhone(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.nome.trim().length < 3) e.nome = 'Informe seu nome.'
  const digits = f.telefone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 11) e.telefone = 'Informe um telefone com DDD.'
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = 'Verifique o e-mail informado.'
  if (f.mensagem.length > 1000) e.mensagem = 'Use até 1.000 caracteres.'
  if (!f.consentimento) e.consentimento = 'É preciso concordar para enviarmos sua mensagem.'
  return e
}

export function ContactForm() {
  const [f, setF] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    const next = { ...f, [k]: v }
    setF(next)
    if (touched) setErrors(validate(next))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(f)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    if (f.empresa) return // armadilha anti-spam
    setStatus('sending')
    try {
      const body = new URLSearchParams({ 'form-name': 'contato', ...f, consentimento: f.consentimento ? 'sim' : 'não' }).toString()
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('ok')
      setF(empty)
      setTouched(false)
    } catch {
      setStatus('error')
    }
  }

  const field = 'mt-2 block w-full border-0 border-b bg-transparent px-0 py-3 text-base text-cocoa placeholder:text-taupe/50 focus:outline-none focus:ring-0 transition-colors'
  const line = (k: keyof Fields) => (errors[k] ? 'border-[#9b4a3c]' : 'border-cocoa/20 focus:border-cocoa')
  const label = 'text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-taupe'
  const err = (k: keyof Fields) =>
    errors[k] && <p id={`e-${k}`} className="mt-2 text-xs text-[#9b4a3c]">{errors[k]}</p>
  const aria = (k: keyof Fields) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `e-${k}` : undefined })

  return (
    <section id="contato" className="bg-sand py-24 sm:py-32 lg:py-40">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Contato"
            title={['Vamos conversar', 'sobre você.']}
            subtitle="Deixe sua mensagem e a equipe retorna o contato. Se preferir, fale agora mesmo pelo WhatsApp."
          />
          <Reveal delay={200} className="mt-10">
            <Button href={links.whatsapp} icon={<WhatsApp />} arrow={false} className="w-full sm:w-auto">Agendar minha consulta</Button>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
          {status === 'ok' ? (
            <div role="status" className="border border-line bg-ivory p-10 text-center sm:p-14">
              <p className="eyebrow justify-center">Mensagem enviada</p>
              <p className="mx-auto mt-6 max-w-sm font-serif text-3xl leading-tight text-cocoa">Obrigada pelo contato. <em className="text-gold">Em breve retornaremos.</em></p>
              <button onClick={() => setStatus('idle')} className="mt-8 min-h-11 text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-taupe underline underline-offset-[6px]">Enviar outra mensagem</button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} name="contato" className="border border-line bg-ivory p-7 sm:p-12">
              <p hidden><label>Não preencha: <input name="empresa" value={f.empresa} onChange={(e) => set('empresa', e.target.value)} tabIndex={-1} autoComplete="off" /></label></p>
              <div className="grid gap-8 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="f-nome" className={label}>Nome *</label>
                  <input id="f-nome" name="nome" autoComplete="name" value={f.nome} onChange={(e) => set('nome', e.target.value)} className={`${field} ${line('nome')}`} placeholder="Seu nome completo" {...aria('nome')} />
                  {err('nome')}
                </div>
                <div>
                  <label htmlFor="f-telefone" className={label}>WhatsApp / telefone *</label>
                  <input id="f-telefone" name="telefone" type="tel" inputMode="tel" autoComplete="tel-national" value={f.telefone} onChange={(e) => set('telefone', maskPhone(e.target.value))} className={`${field} ${line('telefone')}`} placeholder="(31) 99999-9999" {...aria('telefone')} />
                  {err('telefone')}
                </div>
                <div>
                  <label htmlFor="f-email" className={label}>E-mail</label>
                  <input id="f-email" name="email" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={(e) => set('email', e.target.value.trim())} className={`${field} ${line('email')}`} placeholder="opcional" {...aria('email')} />
                  {err('email')}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="f-interesse" className={label}>Interesse</label>
                  <select id="f-interesse" name="interesse" value={f.interesse} onChange={(e) => set('interesse', e.target.value)} className={`${field} ${line('interesse')} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%233b2b23' stroke-width='1.2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")] bg-[length:18px] bg-[right_center] bg-no-repeat`}>
                    <option value="">Selecione (opcional)</option>
                    {procedures.map((p) => <option key={p.id}>{p.name}</option>)}
                    <option>Ainda não sei</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="f-mensagem" className={label}>Mensagem</label>
                  <textarea id="f-mensagem" name="mensagem" rows={4} value={f.mensagem} onChange={(e) => set('mensagem', e.target.value)} className={`${field} ${line('mensagem')} resize-none`} placeholder="Conte um pouco sobre o que você deseja" {...aria('mensagem')} />
                  {err('mensagem')}
                </div>
                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-taupe">
                    <input id="f-consentimento" type="checkbox" checked={f.consentimento} onChange={(e) => set('consentimento', e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#3b2b23]" {...aria('consentimento')} />
                    <span>Concordo com o uso dos meus dados para retorno do contato, conforme a <a href="/politica-de-privacidade" className="text-cocoa underline underline-offset-4">Política de Privacidade</a>.</span>
                  </label>
                  {err('consentimento')}
                </div>
              </div>

              {status === 'error' && (
                <p role="alert" className="mt-8 border-l-2 border-[#9b4a3c] bg-[#9b4a3c]/5 px-4 py-3 text-sm text-cocoa">
                  Não foi possível enviar agora. Por favor, fale conosco pelo{' '}
                  <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">WhatsApp</a>.
                </p>
              )}

              <Button type="submit" disabled={status === 'sending'} className="mt-10 w-full">
                {status === 'sending' ? 'Enviando…' : 'Enviar mensagem'}
              </Button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
