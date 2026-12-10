import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { TEAM_MEMBERS, type PracticeAreaKey, type TeamMember } from '../data/firmData';
import { ResilientImage } from './ResilientImage';

interface TeamSectionProps {
  onConsultPartner: (area: PracticeAreaKey) => void;
}

export function TeamSection({ onConsultPartner }: TeamSectionProps) {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!selectedMember) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedMember(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMember]);

  return (
    <section id="equipe" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#7C5E24]">
            Liderança e Experiência Técnica
          </p>
          <h2 className="font-editorial text-balance mt-2 text-3xl font-semibold tracking-tight text-[#0B1320] sm:text-4xl">
            Sócios atuantes diretamente na condução estratégica de cada caso.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Diferente de bancas massificadas, cada demanda corporativa ou planejamento
            previdenciário na EJC Advogados conta com supervisão direta dos sócios titulares.
          </p>
        </div>

        {/* 3-Column Partner Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F8F9FA]"
            >
              <div>
                <div className="aspect-[3/4] w-full overflow-hidden bg-slate-200">
                  <ResilientImage
                    src={member.image}
                    alt={`${member.name} — ${member.role} da EJC Advogados`}
                    fallbackLabel={member.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#7C5E24]">{member.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{member.oab}</span>
                  </div>

                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#0B1320]">
                    {member.name}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {member.specialty} · {member.experienceYears}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {member.shortBio}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200 px-6 py-4">
                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[#0B1320] underline-offset-4 transition-colors hover:text-[#7C5E24] hover:underline"
                >
                  <span>Ver formação e frentes de atuação</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Partner Credentials Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="partner-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1320]/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#7C5E24]">{selectedMember.role}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedMember.oab}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedMember.experienceYears}</span>
                </div>
                <h3
                  id="partner-modal-title"
                  className="font-editorial mt-2 text-2xl font-semibold text-[#0B1320] sm:text-3xl"
                >
                  {selectedMember.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {selectedMember.specialty}
                </p>
              </div>

              <button
                type="button"
                aria-label="Fechar perfil"
                onClick={() => setSelectedMember(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0B1320]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {selectedMember.shortBio}
              </p>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                  Formação Acadêmica e Credenciais
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedMember.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7C5E24]"
                        aria-hidden="true"
                      />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                  Principais Frentes de Atuação
                </h4>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-medium text-[#0B1320]">
                  {selectedMember.focusAreas.map((focus, idx) => (
                    <span key={focus} className="inline-flex items-center gap-2">
                      <span>{focus}</span>
                      {idx < selectedMember.focusAreas.length - 1 && (
                        <span aria-hidden="true" className="text-slate-400">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="min-h-10 rounded-md border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                Fechar
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetArea: PracticeAreaKey = selectedMember.specialty
                    .toLowerCase()
                    .includes('previdenciário')
                    ? 'previdenciario'
                    : 'trabalhista';
                  setSelectedMember(null);
                  onConsultPartner(targetArea);
                }}
                className="min-h-10 rounded-md bg-[#0B1320] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#162338]"
              >
                Agendar reunião com a equipe
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
