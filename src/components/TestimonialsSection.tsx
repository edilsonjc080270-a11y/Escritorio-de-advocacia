import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/firmData';

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="border-b border-slate-200 bg-[#F8F9FA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#7C5E24]">
              Resultados Comprovados
            </p>
            <h2 className="font-editorial text-balance mt-2 text-3xl font-semibold tracking-tight text-[#0B1320] sm:text-4xl">
              A confiança de quem já protegeu sua empresa ou conquistou seu benefício.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">
            Casos reais conduzidos com sigilo, rigor documental e mensuração clara de impacto
            financeiro.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#7C5E24]">
                    {item.area}
                  </span>
                  <Quote className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
                <div className="rounded-lg bg-[#F8F9FA] p-3.5">
                  <p className="text-xs font-medium text-slate-500">Resultado obtido</p>
                  <p className="tabular-nums mt-1 text-sm font-semibold text-[#0B1320]">
                    {item.outcomeMetric}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#0B1320]">{item.clientName}</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {item.role} · {item.organization}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
