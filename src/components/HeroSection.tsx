import { ArrowRight } from 'lucide-react';
import { FIRM_METRICS, HERO_IMAGE } from '../data/firmData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onPrimaryCta: () => void;
}

export function HeroSection({ onPrimaryCta }: HeroSectionProps) {
  return (
    <section id="inicio" className="bg-[#0B1320] text-white">
      {/* Main Architectural Split Hero */}
      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
          {/* Left Typography Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#D4B46E]">
              <span>São Paulo</span>
              <span aria-hidden="true">·</span>
              <span>OAB/SP 50.505</span>
              <span aria-hidden="true">·</span>
              <span>Atuação Nacional</span>
            </div>

            <h1 className="font-editorial text-balance text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Defesa jurídica estratégica para empresas e segurança previdenciária.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Na EJC Advogados, unimos prevenção de passivos trabalhistas corporativos e
              engenharia previdenciária de precisão para proteger o patrimônio de empresas,
              executivos e segurados.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onPrimaryCta}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-[#C5A25D] px-6 py-3 text-sm font-semibold text-[#0B1320] transition-colors duration-150 hover:bg-[#D4B46E] whitespace-nowrap shrink-0"
              >
                <span>Agendar Análise do Caso</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#areas"
                className="inline-flex min-h-11 items-center text-sm font-medium text-slate-200 underline decoration-slate-500 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-[#C5A25D] whitespace-nowrap shrink-0"
              >
                Explorar áreas de atuação
              </a>
            </div>
          </div>

          {/* Right Architectural Visual */}
          <div className="relative lg:col-span-6">
            <div className="relative h-72 overflow-hidden rounded-lg border border-white/10 sm:h-96 lg:h-full lg:min-h-[440px]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Sala de reuniões executiva da EJC Advogados com vista panorâmica do centro financeiro"
                fallbackLabel="EJC Advogados — Advocacia Trabalhista Empresarial e Previdenciária"
                darkFallback
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1320]/80 via-[#0B1320]/20 to-transparent"
              />
              <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-slate-200">
                <span className="font-medium">Trabalhista Empresarial</span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="font-medium">Direito Previdenciário</span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="text-[#D4B46E]">Atendimento Presencial e Digital</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Proof Strip Directly Below Hero Split */}
      <div className="border-t border-white/10 bg-[#070D17]">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {FIRM_METRICS.map((metric) => (
              <div key={metric.value} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <p className="font-editorial tabular-nums text-3xl font-semibold text-[#D4B46E] sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm leading-snug text-slate-300">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
