export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#070D17] text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="font-editorial text-2xl font-semibold tracking-tight text-white"
            >
              EJC Advogados
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Sociedade de advogados dedicada ao Direito Trabalhista Empresarial e ao Direito
              Previdenciário, com atuação consultiva e contenciosa em todo o Brasil.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Sociedade inscrita na OAB/SP sob o nº 50.505
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-[#D4B46E]">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#areas" className="transition-colors hover:text-white">
                  Áreas de Atuação
                </a>
              </li>
              <li>
                <a href="#equipe" className="transition-colors hover:text-white">
                  Equipe de Sócios
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="transition-colors hover:text-white">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#artigos" className="transition-colors hover:text-white">
                  Blog Jurídico
                </a>
              </li>
              <li>
                <a href="#contato" className="transition-colors hover:text-white">
                  Contato Rápido
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-[#D4B46E]">
              Escritório Central
            </p>
            <address className="mt-4 space-y-2 text-sm not-italic text-slate-300">
              <p>Av. Fagundes Filho, 77 - Conjunto 114</p>
              <p>São Paulo - SP</p>
              <p className="tabular-nums pt-1 text-white">(11) 2335-0469</p>
              <p>contato@ejcadvogados.adv.br</p>
            </address>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 EJC Advogados. Todos os direitos reservados.</p>
          <p>
            Conteúdo meramente informativo, em observância ao Provimento 205/2021 da OAB.
          </p>
        </div>
      </div>
    </footer>
  );
}
