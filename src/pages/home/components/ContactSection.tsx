interface ContactSectionProps {
  lang: 'pt' | 'en';
}

export function ContactSection({ lang }: ContactSectionProps) {
  const t = {
    pt: {
      label: 'COMEÇA AQUI',
      headline1: 'Estás a perder leads',
      headline2: 'sem saber?',
      description: 'Tens 30 minutos?\nDescobre onde estás a perder clientes e o que automatizar primeiro.\nSem compromisso.',
      button: 'Agendar Análise Gratuita',
      trust1: 'Baseados em Portugal, disponíveis remotamente',
      trust2: 'Respondemos em menos de 24 horas',
    },
    en: {
      label: 'GET STARTED',
      headline1: 'Are you losing leads',
      headline2: 'without knowing?',
      description: 'Got 30 minutes?\nDiscover where you\'re losing clients and what to automate first.\nNo commitment.',
      button: 'Book 30 Free Minutes →',
      trust1: 'Based in Portugal, available remotely',
      trust2: 'We respond within 24 hours',
    }
  };

  const text = t[lang];

  return (
    <section id="contacto" className="py-24 bg-gradient-to-b from-slate-900 via-violet-900/20 to-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <p className="text-violet-400 text-xs font-semibold tracking-[0.2em] uppercase mb-6">
                {text.label}
              </p>
              <h3 className="text-4xl md:text-[48px] font-light text-white mb-6 leading-tight tracking-[0.05em]">
                {text.headline1}<br />
                <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                  {text.headline2}
                </span>
              </h3>
              <p className="text-gray-400 text-base font-normal leading-[1.7] whitespace-pre-line">
                {text.description}
              </p>
            </div>
          </div>

          {/* Right Side — CTA */}
          <div className="bg-gradient-to-br from-slate-800/30 to-slate-700/30 rounded-3xl p-8 backdrop-blur-sm border border-gray-700/30 flex flex-col gap-6">

            <a
              href="https://calendly.com/simplesflow/simplesflow"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block text-center bg-gradient-to-r from-violet-600 to-purple-600 text-white py-5 rounded-xl font-medium text-lg hover:from-violet-500 hover:to-purple-500 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-violet-500/30 whitespace-nowrap cursor-pointer tracking-wide"
            >
              {text.button}
            </a>

            <div className="flex flex-col gap-3 mt-2">
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center text-violet-400 text-sm">
                  <i className="ri-map-pin-line"></i>
                </span>
                <span className="text-white/50 text-[12px] font-light">{text.trust1}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center text-violet-400 text-sm">
                  <i className="ri-time-line"></i>
                </span>
                <span className="text-white/50 text-[12px] font-light">{text.trust2}</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
