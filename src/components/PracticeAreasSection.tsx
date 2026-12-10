import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PRACTICE_PILLARS, type PracticeAreaKey } from '../data/firmData';

interface PracticeAreasSectionProps {
  onSelectArea: (area: PracticeAreaKey) => void;
}

type FilterMode = 'all' | 'trabalhista' | 'previdenciario';

export function PracticeAreasSection({ onSelectArea }: PracticeAreasSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const visiblePillars =
    filter === 'all'
      ? PRACTICE_PILLARS
      : PRACTICE_PILLARS.filter((pillar) => pillar.id === filter);

  return (
    <section id="areas" className="border-b border-slate-200 bg-[#F8F9FA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#7C5E24]">
              Áreas de Atuação Especializada
            </p>
            <h2 className="font-editorial text-balance mt-2 text-3xl font-semibold tracking-tight text-[#0B1320] sm:text-4xl">
              Atuação técnica concentrada em dois pilares complementares.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Estruturamos soluções jurídicas sob medida para reduzir riscos trabalhistas na operação
              empresarial e assegurar a máxima eficiência patrimonial em demandas previdenciárias.
            </p>
          </div>

          {/* Interactive Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar áreas de atuação"
            className="inline-flex self-start rounded-lg border border-slate-200 bg-white p-1 lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`min-h-10 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'bg-[#0B1320] text-white'
                  : 'text-slate-600 hover:text-[#0B1320]'
              }`}
            >
              Todas as Áreas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'trabalhista'}
              onClick={() => setFilter('trabalhista')}
              className={`min-h-10 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                filter === 'trabalhista'
                  ? 'bg-[#0B1320] text-white'
                  : 'text-slate-600 hover:text-[#0B1320]'
              }`}
            >
              Trabalhista Empresarial
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'previdenciario'}
              onClick={() => setFilter('previdenciario')}
              className={`min-h-10 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                filter === 'previdenciario'
                  ? 'bg-[#0B1320] text-white'
                  : 'text-slate-600 hover:text-[#0B1320]'
              }`}
            >
              Direito Previdenciário
            </button>
          </div>
        </div>

        {/* Asymmetric Editorial Pillars */}
        <div className="mt-12 space-y-12">
          {visiblePillars.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Pillar Summary Column */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#7C5E24] tabular-nums">
                      <span>{pillar.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>Núcleo Especializado</span>
                    </div>
                    <h3 className="font-editorial text-balance mt-2 text-2xl font-semibold tracking-tight text-[#0B1320] sm:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-slate-700">
                      {pillar.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {pillar.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-slate-200 pt-6">
                    <p className="text-xs font-medium text-slate-500">
                      Público atendido
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0B1320]">
                      {pillar.audience}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectArea(pillar.defaultSubject)}
                      className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0B1320] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#162338] whitespace-nowrap shrink-0"
                    >
                      <span>Solicitar Atendimento em {pillar.id === 'trabalhista' ? 'Trabalhista' : 'Previdenciário'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Sub-services Structured Column */}
                <div className="divide-y divide-slate-200 lg:col-span-7">
                  {pillar.subServices.map((sub, idx) => (
                    <div
                      key={sub.code}
                      className={idx === 0 ? 'pb-6' : idx === pillar.subServices.length - 1 ? 'pt-6' : 'py-6'}
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="tabular-nums text-xs font-semibold text-[#7C5E24]">
                          {sub.code}
                        </span>
                        <h4 className="text-base font-semibold text-[#0B1320] sm:text-lg">
                          {sub.title}
                        </h4>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {sub.description}
                      </p>
                      <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-1">
                        {sub.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs text-slate-700 sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#7C5E24]"
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
