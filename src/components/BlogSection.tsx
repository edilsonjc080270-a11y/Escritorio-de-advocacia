import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Check, X } from 'lucide-react';
import {
  BLOG_ARTICLES,
  type BlogArticle,
  type PracticeAreaKey,
} from '../data/firmData';
import { ResilientImage } from './ResilientImage';

interface BlogSectionProps {
  onConsultTopic: (area: PracticeAreaKey) => void;
}

type BlogFilter = 'all' | 'Trabalhista Empresarial' | 'Direito Previdenciário';

export function BlogSection({ onConsultTopic }: BlogSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<BlogFilter>('all');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  const filteredArticles =
    categoryFilter === 'all'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === categoryFilter);

  const featuredArticles = filteredArticles.filter((a) => Boolean(a.image));
  const briefArticles = filteredArticles.filter((a) => !a.image);

  return (
    <section id="artigos" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#7C5E24]">
              Publicações e Informativos Jurídicos
            </p>
            <h2 className="font-editorial text-balance mt-2 text-3xl font-semibold tracking-tight text-[#0B1320] sm:text-4xl">
              Análises práticas sobre decisões trabalhistas e previdenciárias.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Artigos escritos pelos nossos sócios com foco em prevenção de passivos,
              mudanças jurisprudenciais e planejamento de benefícios.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar artigos por categoria"
            className="inline-flex flex-wrap self-start rounded-lg border border-slate-200 bg-[#F8F9FA] p-1 lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'all'}
              onClick={() => setCategoryFilter('all')}
              className={`min-h-10 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                categoryFilter === 'all'
                  ? 'bg-[#0B1320] text-white'
                  : 'text-slate-600 hover:text-[#0B1320]'
              }`}
            >
              Todos os Artigos
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'Trabalhista Empresarial'}
              onClick={() => setCategoryFilter('Trabalhista Empresarial')}
              className={`min-h-10 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                categoryFilter === 'Trabalhista Empresarial'
                  ? 'bg-[#0B1320] text-white'
                  : 'text-slate-600 hover:text-[#0B1320]'
              }`}
            >
              Trabalhista Empresarial
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={categoryFilter === 'Direito Previdenciário'}
              onClick={() => setCategoryFilter('Direito Previdenciário')}
              className={`min-h-10 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                categoryFilter === 'Direito Previdenciário'
                  ? 'bg-[#0B1320] text-white'
                  : 'text-slate-600 hover:text-[#0B1320]'
              }`}
            >
              Direito Previdenciário
            </button>
          </div>
        </div>

        {/* Featured Visual Articles */}
        {featuredArticles.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F8F9FA]"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                    <ResilientImage
                      src={article.image!}
                      alt={article.imageAlt ?? article.title}
                      fallbackLabel={article.category}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#7C5E24]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-editorial text-balance mt-3 text-2xl leading-snug font-semibold text-[#0B1320]">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-slate-200 px-6 py-4 sm:px-7">
                  <span className="truncate text-xs font-medium text-slate-600">
                    Por {article.authorName}
                  </span>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[#0B1320] underline-offset-4 transition-colors hover:text-[#7C5E24] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Ler artigo</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Secondary Editorial Legal Briefs (Typographic Cards) */}
        {briefArticles.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {briefArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#7C5E24]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-editorial text-balance mt-3 text-2xl leading-snug font-semibold text-[#0B1320]">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
                  <span className="truncate text-xs font-medium text-slate-600">
                    Por {article.authorName}
                  </span>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[#0B1320] underline-offset-4 transition-colors hover:text-[#7C5E24] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Ler artigo</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1320]/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <article
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#7C5E24]">{activeArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </div>

                <h3
                  id="article-modal-title"
                  className="font-editorial text-balance mt-3 text-2xl leading-tight font-semibold text-[#0B1320] sm:text-3xl"
                >
                  {activeArticle.title}
                </h3>

                <p className="mt-3 text-xs font-medium text-slate-600">
                  {activeArticle.authorName} — {activeArticle.authorRole}
                </p>
              </div>

              <button
                type="button"
                aria-label="Fechar artigo"
                onClick={() => setActiveArticle(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0B1320]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeArticle.image && (
              <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-lg bg-slate-100">
                <ResilientImage
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt ?? activeArticle.title}
                  fallbackLabel={activeArticle.category}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="mt-7 space-y-6">
              {activeArticle.sections.map((section) => (
                <div key={section.heading} className="space-y-3">
                  <h4 className="text-lg font-semibold text-[#0B1320]">
                    {section.heading}
                  </h4>
                  {section.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-sm leading-relaxed text-slate-700 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}

              <div className="rounded-lg border border-slate-200 bg-[#F8F9FA] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#0B1320]">
                  <BookOpen className="h-4 w-4 text-[#7C5E24]" aria-hidden="true" />
                  <span>Pontos-Chave para sua Decisão</span>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {activeArticle.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7C5E24]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <p className="text-xs text-slate-500">
                Conteúdo informativo. Cada caso concreto exige análise documental individualizada.
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="min-h-10 rounded-md border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                >
                  Fechar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = activeArticle.targetArea;
                    setActiveArticle(null);
                    onConsultTopic(target);
                  }}
                  className="min-h-10 rounded-md bg-[#0B1320] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#162338]"
                >
                  Consultar especialista sobre este tema
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
