import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onSelectConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Blog Jurídico', href: '#artigos' },
  { label: 'Contato', href: '#contato' },
];

export function Header({ onSelectConsultation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onSelectConsultation();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8F9FA]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          className="font-editorial text-2xl font-semibold tracking-tight text-[#0B1320] whitespace-nowrap shrink-0"
        >
          EJC Advogados
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 underline-offset-4 transition-colors duration-150 hover:text-[#0B1320] hover:underline whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden min-h-10 items-center justify-center rounded-md bg-[#0B1320] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#162338] md:inline-flex whitespace-nowrap shrink-0"
          >
            Agendar Consulta
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B1320] transition-colors hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0B1320]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-2 flex min-h-11 w-full items-center justify-center rounded-md bg-[#0B1320] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#162338]"
            >
              Agendar Consulta
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
