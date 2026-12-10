import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import type { PracticeAreaKey } from '../data/firmData';

interface ContactSectionProps {
  preselectedArea: PracticeAreaKey | null;
}

type ClientProfile = 'empresa' | 'pessoa_fisica';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  consent?: string;
}

const AREA_LABELS: Record<PracticeAreaKey, string> = {
  trabalhista: 'Direito Trabalhista Empresarial',
  previdenciario: 'Direito Previdenciário',
  compliance: 'Compliance e Auditoria Trabalhista',
  planejamento: 'Planejamento Previdenciário',
};

function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ContactSection({ preselectedArea }: ContactSectionProps) {
  const [profile, setProfile] = useState<ClientProfile>('empresa');
  const [name, setName] = useState('');
  const [companyOrRole, setCompanyOrRole] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState<PracticeAreaKey>('trabalhista');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedProtocol, setSubmittedProtocol] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedArea) {
      setArea(preselectedArea);
      if (preselectedArea === 'previdenciario' || preselectedArea === 'planejamento') {
        setProfile('pessoa_fisica');
      } else {
        setProfile('empresa');
      }
      setSubmittedProtocol(null);
    }
  }, [preselectedArea]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 3) {
      nextErrors.name = 'Informe seu nome completo (mínimo de 3 caracteres).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Digite um endereço de e-mail válido.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
    }
    if (message.trim().length < 15) {
      nextErrors.message = 'Descreva brevemente sua demanda (mínimo de 15 caracteres).';
    }
    if (!consent) {
      nextErrors.consent = 'Confirme a autorização de contato para darmos andamento ao atendimento.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setSubmittedProtocol(`EJC-2026-${randomCode}`);
  };

  const handleReset = () => {
    setName('');
    setCompanyOrRole('');
    setEmail('');
    setPhone('');
    setMessage('');
    setConsent(false);
    setErrors({});
    setSubmittedProtocol(null);
  };

  return (
    <section id="contato" className="bg-[#F8F9FA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Office Channels & SLA */}
          <div className="flex flex-col justify-between rounded-xl bg-[#0B1320] p-8 text-white lg:col-span-5 lg:p-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#D4B46E]">
                Atendimento Direto com Sócios
              </p>
              <h2 className="font-editorial text-balance mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Agende uma análise técnica do seu caso ou passivo.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Envie os detalhes iniciais da sua demanda pelo formulário ao lado. Um advogado
                especialista analisará o contexto e retornará para agendar reunião presencial em
                São Paulo ou por videoconferência.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/15 pt-7 text-sm">
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B46E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Retorno em até 1 dia útil</p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Segunda a sexta-feira, das 08h30 às 18h30
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B46E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white tabular-nums">(11) 2335-0469</p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Central de atendimento e plantão corporativo
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B46E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">contato@ejcadvogados.adv.br</p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Canal direto para envio de documentos e solicitações
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B46E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">
                      Av. Fagundes Filho, 77 - Conjunto 114
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      São Paulo - SP · Atendimento nacional digital
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-slate-300">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B46E]"
                aria-hidden="true"
              />
              <span>
                Todas as informações compartilhadas são protegidas por sigilo profissional nos
                termos do Estatuto da Advocacia e da OAB.
              </span>
            </div>
          </div>

          {/* Right Column: Validated Quick Contact Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-8 lg:col-span-7 lg:p-10">
            {submittedProtocol ? (
              <div className="flex h-full flex-col justify-center py-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="font-editorial mt-5 text-3xl font-semibold text-[#0B1320]">
                  Solicitação registrada com sucesso.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Agradecemos o contato, <strong className="text-[#0B1320]">{name}</strong>. Nossa
                  equipe especializada em{' '}
                  <strong className="text-[#0B1320]">{AREA_LABELS[area]}</strong> analisará sua
                  solicitação e entrará em contato pelo telefone{' '}
                  <span className="tabular-nums font-medium text-[#0B1320]">{phone}</span> ou
                  e-mail <span className="font-medium text-[#0B1320]">{email}</span> em até 1 dia
                  útil.
                </p>

                <div className="mt-6 rounded-lg border border-slate-200 bg-[#F8F9FA] p-5 text-sm">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-slate-500">Protocolo de atendimento</p>
                      <p className="tabular-nums mt-0.5 font-semibold text-[#0B1320]">
                        {submittedProtocol}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Perfil do atendimento</p>
                      <p className="mt-0.5 font-semibold text-[#0B1320]">
                        {profile === 'empresa' ? 'Empresa (Pessoa Jurídica)' : 'Pessoa Física'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-11 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#0B1320] transition-colors hover:bg-slate-100"
                  >
                    Enviar nova solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-[#0B1320]">
                      Formulário de Contato Rápido
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Preencha os campos abaixo para agilizar sua triagem técnica.
                    </p>
                  </div>

                  {/* Client Profile Toggle */}
                  <div
                    role="group"
                    aria-label="Tipo de atendimento"
                    className="inline-flex self-start rounded-lg border border-slate-200 bg-[#F8F9FA] p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setProfile('empresa')}
                      className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        profile === 'empresa'
                          ? 'bg-[#0B1320] text-white'
                          : 'text-slate-600 hover:text-[#0B1320]'
                      }`}
                    >
                      Empresa (PJ)
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfile('pessoa_fisica')}
                      className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        profile === 'pessoa_fisica'
                          ? 'bg-[#0B1320] text-white'
                          : 'text-slate-600 hover:text-[#0B1320]'
                      }`}
                    >
                      Pessoa Física
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#0B1320]"
                    >
                      Nome completo *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Ex.: Mariana Silveira"
                      className="mt-1.5 min-h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-[#0B1320]"
                    >
                      {profile === 'empresa' ? 'Empresa / Cargo (opcional)' : 'Profissão (opcional)'}
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={companyOrRole}
                      onChange={(e) => setCompanyOrRole(e.target.value)}
                      placeholder={
                        profile === 'empresa'
                          ? 'Ex.: Grupo Alfa · Diretoria Jurídica'
                          : 'Ex.: Médico, Engenheiro, Empresário'
                      }
                      className="mt-1.5 min-h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0B1320]"
                    >
                      E-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="nome@empresa.com.br"
                      className="mt-1.5 min-h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#0B1320]"
                    >
                      Telefone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatBrazilianPhone(e.target.value));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="(11) 99999-9999"
                      className="mt-1.5 min-h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] tabular-nums placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-area"
                    className="block text-xs font-semibold text-[#0B1320]"
                  >
                    Área de interesse *
                  </label>
                  <select
                    id="contact-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value as PracticeAreaKey)}
                    className="mt-1.5 min-h-11 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] focus:border-[#0B1320] focus:outline-none"
                  >
                    <option value="trabalhista">
                      Direito Trabalhista Empresarial (Contencioso / Sindical / FAP)
                    </option>
                    <option value="compliance">
                      Compliance e Auditoria Trabalhista Preventiva
                    </option>
                    <option value="previdenciario">
                      Direito Previdenciário (Aposentadorias, Revisões e INSS)
                    </option>
                    <option value="planejamento">
                      Planejamento Previdenciário e Cálculos de Benefício
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0B1320]"
                  >
                    Resumo da demanda *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Descreva brevemente o contexto da sua empresa ou a questão previdenciária que deseja analisar."
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#0B1320]"
                    />
                    <span className="text-xs leading-relaxed text-slate-600">
                      Autorizo a EJC Advogados a utilizar meus dados exclusivamente para retorno
                      sobre esta solicitação jurídica, em conformidade com a LGPD.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.consent}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#0B1320] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#162338] sm:w-auto"
                  >
                    Enviar Solicitação de Análise
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
