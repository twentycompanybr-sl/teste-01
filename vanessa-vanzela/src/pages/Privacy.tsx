import { useEffect } from 'react'
import { address, links, profile } from '../content/site'

/** ✎ Modelo de política de privacidade (LGPD). Revisar com assessoria jurídica. */
export function Privacy() {
  useEffect(() => {
    document.title = `Política de Privacidade | ${profile.name}`
    window.scrollTo(0, 0)
  }, [])

  const h = 'mt-12 font-serif text-2xl text-cocoa'
  return (
    <main className="bg-ivory pb-28 pt-36 sm:pt-44">
      <article className="wrap max-w-3xl text-[0.98rem] leading-[1.85] text-taupe">
        <p className="eyebrow">Transparência</p>
        <h1 className="display mt-6 text-4xl leading-tight text-cocoa sm:text-6xl">
          Política de <em className="text-gold">privacidade</em>
        </h1>
        <p className="mt-8">
          Esta política explica como o site de {profile.name} ({profile.profession} · {profile.cro}) trata os dados pessoais de quem o visita, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
        </p>

        <h2 className={h}>Quais dados coletamos</h2>
        <p className="mt-4">Somente os dados que você nos envia voluntariamente pelo formulário de contato: nome, telefone, e-mail (opcional), interesse e mensagem. Não coletamos dados de saúde pelo site.</p>

        <h2 className={h}>Para que usamos</h2>
        <p className="mt-4">Exclusivamente para retornar o seu contato e agendar atendimentos. Não vendemos nem compartilhamos seus dados para fins de publicidade.</p>

        <h2 className={h}>Serviços de terceiros</h2>
        <p className="mt-4">
          O site exibe um mapa do Google Maps e contém links para o WhatsApp e o Instagram. Ao usar esses serviços, você está sujeito às políticas de privacidade de cada um. O formulário é processado pelo provedor de hospedagem do site.
        </p>

        <h2 className={h}>Imagens de pacientes</h2>
        <p className="mt-4">As fotografias de resultados e os depoimentos são publicados somente com autorização expressa dos pacientes, que pode ser revogada a qualquer momento.</p>

        <h2 className={h}>Seus direitos</h2>
        <p className="mt-4">Você pode solicitar a qualquer momento o acesso, a correção ou a exclusão dos seus dados pelo nosso WhatsApp.</p>

        <h2 className={h}>Contato</h2>
        <p className="mt-4">
          {profile.name} · {address.street}, {address.city} – {address.state}, CEP {address.zip}.{' '}
          <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="text-cocoa underline underline-offset-4">Fale pelo WhatsApp</a>.
        </p>

        <a href="/" className="mt-16 inline-flex min-h-11 items-center text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-cocoa underline underline-offset-[6px]">← Voltar ao site</a>
      </article>
    </main>
  )
}
