import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ButtonAnchor, buttonClass } from '../components/Button';
import { Instagram, Mail, Pin, WhatsApp } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { Container, Eyebrow, PageHero } from '../components/Sections';
import { Seo } from '../components/Seo';
import { pages } from '../config/seo';
import { formatPhone, hasWhatsApp, instagramUrl, site, whatsappLink } from '../config/site';
import { categories, occasions } from '../data/categories';
import { photos } from '../data/images';
import { buildQuoteMessage, emptyQuote, maskPhone, todayISO, validateQuote, type QuoteErrors, type QuoteForm } from '../lib/quote';

function Field({
  label,
  required,
  error,
  hint,
  children,
  id,
  className = '',
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  id: string;
  className?: string;
}) {
  return (
    <div className={`field ${error ? 'has-error' : ''} ${className}`}>
      <label htmlFor={id} className="block text-[0.62rem] font-medium uppercase tracking-wide2 text-grafite-soft">
        {label} {required ? <span className="text-accent-dark" aria-hidden>*</span> : <span className="normal-case tracking-normal text-grafite-soft/70">(opcional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-erro`} className="mt-2 text-[0.75rem] text-[#9b3d33]" role="alert">{error}</p>
      ) : hint ? (
        <p className="mt-2 text-[0.72rem] text-grafite-soft/80">{hint}</p>
      ) : null}
    </div>
  );
}

export default function Contact() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [form, setForm] = useState<QuoteForm>(emptyQuote);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [params] = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [minDate, setMinDate] = useState<string>();

  useEffect(() => setMinDate(todayISO()), []);

  // Pré-seleciona o tipo de evento vindo da página de serviços (?evento=salgados)
  useEffect(() => {
    const slug = params.get('evento');
    const cat = categories.find((c) => c.slug === slug);
    if (cat) setForm((f) => (f.servico ? f : { ...f, servico: cat.eventLabel }));
  }, [params]);

  useEffect(() => {
    if (sentUrl) successRef.current?.focus();
  }, [sentUrl]);

  const set = (k: keyof QuoteForm) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    let v = e.target.value;
    if (k === 'whatsapp') v = maskPhone(v);
    if (k === 'convidados') v = v.replace(/\D/g, '').slice(0, 5);
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateQuote(form);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const url = whatsappLink(buildQuoteMessage(form));
    setSentUrl(url);
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url;
  };

  const aria = (k: keyof QuoteForm) => ({
    id: id(k),
    name: k,
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${id(k)}-erro` : undefined,
  });

  return (
    <>
      <Seo meta={pages.contato} />
      <PageHero
        compact
        photo={photos.pratoJantar}
        eyebrow="Contato e orçamento"
        title={<>Vamos planejar o seu <em className="text-accent-light">evento</em>?</>}
        intro="Conte-nos sobre a sua ocasião. Ao enviar, sua solicitação será organizada automaticamente e direcionada ao nosso WhatsApp."
      />

      <section className="bg-linen py-16 sm:py-24 lg:py-32">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* FORMULÁRIO */}
          <Reveal className="bg-white px-5 py-10 shadow-[0_30px_60px_-40px_rgba(24,23,22,.35)] sm:p-12 lg:col-span-7 lg:p-14">
            {sentUrl ? (
              <div ref={successRef} tabIndex={-1} className="py-10 text-center outline-none" aria-live="polite">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-accent text-ink">
                  <WhatsApp className="h-7 w-7" />
                </span>
                <h2 className="mt-8 font-serif text-[2.2rem] font-light leading-tight text-ink">Sua solicitação está pronta.</h2>
                <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-[1.8] text-grafite-soft">
                  Abrimos o WhatsApp com a mensagem organizada. Basta confirmar o envio para que a nossa equipe receba os detalhes do seu evento.
                </p>
                <div className="mt-10 flex flex-col items-center gap-4">
                  <ButtonAnchor href={sentUrl} variant="ink"><WhatsApp className="h-4 w-4" /> Abrir o WhatsApp novamente</ButtonAnchor>
                  <button type="button" onClick={() => setSentUrl(null)} className="py-2 text-[0.66rem] font-medium uppercase tracking-wide2 text-grafite-soft underline-offset-4 hover:text-ink hover:underline">
                    Editar informações
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby={id('titulo')}>
                <Eyebrow>Solicitação de orçamento</Eyebrow>
                <h2 id={id('titulo')} className="mt-5 font-serif text-[2rem] font-light leading-tight text-ink sm:text-[2.4rem]">
                  Conte-nos sobre o seu evento
                </h2>
                <p className="mt-3 text-[0.85rem] text-grafite-soft">
                  Campos com <span className="text-accent-dark">*</span> são obrigatórios.
                </p>

                <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                  <Field label="Nome completo" required id={id('nome')} error={errors.nome} className="sm:col-span-2">
                    <input {...aria('nome')} type="text" autoComplete="name" value={form.nome} onChange={set('nome')} className="input" />
                  </Field>
                  <Field label="WhatsApp" required id={id('whatsapp')} error={errors.whatsapp}>
                    <input {...aria('whatsapp')} type="tel" inputMode="tel" autoComplete="tel" placeholder="07xxx xxxxxx" value={form.whatsapp} onChange={set('whatsapp')} className="input" />
                  </Field>
                  <Field label="E-mail" id={id('email')} error={errors.email}>
                    <input {...aria('email')} type="email" inputMode="email" autoComplete="email" value={form.email} onChange={set('email')} className="input" />
                  </Field>
                  <Field label="Tipo de evento" required id={id('evento')} error={errors.evento}>
                    <select {...aria('evento')} value={form.evento} onChange={set('evento')} className="input select">
                      <option value="">Selecione</option>
                      {occasions.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Serviço de interesse" id={id('servico')}>
                    <select {...aria('servico')} value={form.servico} onChange={set('servico')} className="input select">
                      <option value="">Selecione</option>
                      {categories.map((c) => (
                        <option key={c.slug} value={c.eventLabel}>{c.eventLabel}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Data desejada" required id={id('data')} error={errors.data}>
                    <input {...aria('data')} type="date" min={minDate} value={form.data} onChange={set('data')} className="input" />
                  </Field>
                  <Field label="Convidados (estimativa)" id={id('convidados')} error={errors.convidados}>
                    <input {...aria('convidados')} type="text" inputMode="numeric" value={form.convidados} onChange={set('convidados')} className="input" />
                  </Field>
                  <Field label="Cidade e local do evento" required id={id('local')} error={errors.local} hint="Ex.: cidade, nome do espaço ou endereço." className="sm:col-span-2">
                    <input {...aria('local')} type="text" autoComplete="address-level2" value={form.local} onChange={set('local')} className="input" />
                  </Field>
                  <Field label="Detalhes do menu" id={id('descricao')} hint="Pratos desejados, preferências, restrições alimentares e o que você imagina para o buffet." className="sm:col-span-2">
                    <textarea {...aria('descricao')} rows={5} value={form.descricao} onChange={set('descricao')} className="input resize-y" />
                  </Field>
                </div>

                <button type="submit" className={buttonClass('ink', 'mt-12 w-full !min-h-[60px] !text-[0.72rem] !tracking-[0.22em]')}>
                  <WhatsApp className="h-5 w-5 text-accent-light" />
                  Enviar solicitação de orçamento
                </button>
                <p className="mt-4 text-center text-[0.72rem] leading-relaxed text-grafite-soft">
                  Ao enviar, o WhatsApp será aberto com a sua mensagem pronta. Seus dados não ficam armazenados neste site.
                </p>
              </form>
            )}
          </Reveal>

          {/* ATENDIMENTO */}
          <aside className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={150} className="lg:sticky lg:top-32">
              <Eyebrow>Atendimento</Eyebrow>
              <p className="mt-6 font-serif text-[1.9rem] font-light leading-[1.2] text-ink">
                Prefere conversar diretamente? Estamos à disposição.
              </p>

              <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
                <ContactRow icon={<WhatsApp className="h-5 w-5" />} label="WhatsApp">
                  {hasWhatsApp ? (
                    <a href={whatsappLink(`Olá, ${site.name}! Vim pelo site e gostaria de um orçamento.`)} target="_blank" rel="noopener noreferrer" className="hover:text-accent-dark">
                      {formatPhone(site.whatsapp)}
                    </a>
                  ) : (
                    <span className="text-grafite-soft">Número a configurar</span>
                  )}
                </ContactRow>
                <ContactRow icon={<Instagram className="h-5 w-5" />} label="Instagram">
                  {instagramUrl ? (
                    <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-dark">@{site.instagram}</a>
                  ) : (
                    <span className="text-grafite-soft">Perfil a configurar</span>
                  )}
                </ContactRow>
                {site.email && (
                  <ContactRow icon={<Mail className="h-5 w-5" />} label="E-mail">
                    <a href={`mailto:${site.email}`} className="hover:text-accent-dark">{site.email}</a>
                  </ContactRow>
                )}
                {(site.address || site.serviceArea || site.city) && (
                  <ContactRow icon={<Pin className="h-5 w-5" />} label={site.address ? 'Endereço' : 'Região de atendimento'}>
                    <span>{site.address || site.serviceArea || site.city}</span>
                  </ContactRow>
                )}
              </ul>

              {site.demo && !hasWhatsApp && (
                <p className="mt-6 border-l-2 border-accent bg-white/60 px-4 py-3 text-[0.75rem] leading-relaxed text-grafite-soft">
                  <strong className="font-medium text-grafite">Demonstração:</strong> o WhatsApp comercial ainda não foi configurado. Enquanto isso, o
                  formulário abre o WhatsApp para que você escolha o contato de destino.
                </p>
              )}

              {site.mapEmbedUrl && (
                <div className="mt-10 aspect-[4/3] overflow-hidden bg-white">
                  <iframe
                    src={site.mapEmbedUrl}
                    title={`Localização do ${site.name}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0 grayscale-[.4]"
                  />
                </div>
              )}
            </Reveal>
          </aside>
        </Container>
      </section>
    </>
  );
}

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-5 py-6">
      <span className="mt-0.5 text-accent-dark">{icon}</span>
      <span>
        <span className="block text-[0.6rem] font-medium uppercase tracking-label text-grafite-soft">{label}</span>
        <span className="mt-1.5 block text-[0.98rem] text-ink">{children}</span>
      </span>
    </li>
  );
}
