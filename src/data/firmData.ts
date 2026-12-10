export type PracticeAreaKey =
  | 'trabalhista'
  | 'previdenciario'
  | 'compliance'
  | 'planejamento';

export interface PracticeSubService {
  code: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface PracticePillar {
  id: 'trabalhista' | 'previdenciario';
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  audience: string;
  defaultSubject: PracticeAreaKey;
  subServices: PracticeSubService[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  oab: string;
  experienceYears: string;
  image: string;
  shortBio: string;
  credentials: string[];
  focusAreas: string[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  organization: string;
  area: 'Direito Trabalhista Empresarial' | 'Direito Previdenciário';
  challenge: string;
  outcomeMetric: string;
  quote: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Trabalhista Empresarial' | 'Direito Previdenciário';
  date: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  image?: string;
  imageAlt?: string;
  excerpt: string;
  targetArea: PracticeAreaKey;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
}

export const HERO_IMAGE = '/src/assets/images/hero_law_office_1796856850651.jpg';

export const FIRM_METRICS = [
  {
    value: '22 anos',
    label: 'De atuação dedicada em tribunais regionais e superiores',
  },
  {
    value: 'R$ 140M+',
    label: 'Em passivos trabalhistas e tributários mitigados para empresas',
  },
  {
    value: '2.400+',
    label: 'Processos contenciosos e planejamentos previdenciários conduzidos',
  },
  {
    value: '94%',
    label: 'De decisões favoráveis em recursos estratégicos e revisões',
  },
];

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    id: 'trabalhista',
    number: '01.',
    title: 'Direito Trabalhista Empresarial',
    subtitle: 'Prevenção de passivos, governança de RH e defesa contenciosa de alta complexidade',
    summary:
      'Atuamos lado a lado com diretorias jurídicas, financeiras e de recursos humanos para blindar operações corporativas contra riscos trabalhistas, estruturar políticas internas seguras e defender a empresa em todas as instâncias.',
    audience: 'Indústrias, grupos logísticos, varejo, saúde e empresas de tecnologia',
    defaultSubject: 'trabalhista',
    subServices: [
      {
        code: '01.1',
        title: 'Contencioso Trabalhista Estratégico',
        description:
          'Defesa técnica em reclamações trabalhistas individuais e coletivas, ações civis públicas movidas pelo MPT e sustentações orais nos TRTs e no TST.',
        deliverables: [
          'Mapeamento de teses de alto impacto financeiro',
          'Gestão ativa de acordos e provisionamento contábil',
          'Atuação recursal especializada até instâncias superiores',
        ],
      },
      {
        code: '01.2',
        title: 'Compliance Trabalhista e Auditoria Preventiva',
        description:
          'Diagnóstico completo de rotinas de departamento pessoal, controles de jornada, banco de horas, terceirização e adequação à NR-1 e à LGPD trabalhista.',
        deliverables: [
          'Relatório de matriz de risco por departamento',
          'Revisão de contratos executivos, PJ e prestadores',
          'Treinamento jurídico para lideranças e prepostos',
        ],
      },
      {
        code: '01.3',
        title: 'Negociações Sindicais e Reestruturações',
        description:
          'Condução de acordos e convenções coletivas, planos de demissão consensual, encerramento de unidades e due diligence trabalhista em fusões e aquisições.',
        deliverables: [
          'Mesa de negociação com entidades sindicais',
          'Estruturação de PLR e remuneração variável segura',
          'Pareceres de risco trabalhista em operações de M&A',
        ],
      },
    ],
  },
  {
    id: 'previdenciario',
    number: '02.',
    title: 'Direito Previdenciário',
    subtitle: 'Planejamento patrimonial de aposentadorias, revisões de benefícios e defesas previdenciárias',
    summary:
      'Combinamos cálculos atuariais precisos com domínio técnico da legislação do INSS e dos regimes próprios para garantir o melhor benefício possível ou reduzir encargos previdenciários indevidos sobre a folha empresarial.',
    audience: 'Executivos, profissionais liberais, segurados especiais e departamentos financeiros',
    defaultSubject: 'previdenciario',
    subServices: [
      {
        code: '02.1',
        title: 'Planejamento Previdenciário Personalizado',
        description:
          'Estudo completo do histórico contributivo (CNIS), projeção de cenários nas regras de transição e definição do momento ideal para requerer a aposentadoria.',
        deliverables: [
          'Auditoria de vínculos, salários de contribuição e pendências',
          'Simulação comparativa de retorno financeiro de cada regra',
          'Estratégia de recolhimentos complementares e averbações',
        ],
      },
      {
        code: '02.2',
        title: 'Aposentadoria Especial e Revisões Judiciais',
        description:
          'Conversão e reconhecimento de tempo especial exposto a agentes nocivos (PPP e LTCAT), revisão de teto, inclusão de verbas trabalhistas reconhecidas e pensões.',
        deliverables: [
          'Análise técnica de PPP, LTCAT e laudos periciais',
          'Requerimentos administrativos e recursos no CRPS',
          'Ações revisionais e concessórias na Justiça Federal',
        ],
      },
      {
        code: '02.3',
        title: 'Previdenciário Empresarial (FAP, NTEP e RAT)',
        description:
          'Contestação do Fator Acidentário de Prevenção e do Nexo Técnico Epidemiológico Previdenciário para reduzir a alíquota de contribuição previdenciária da empresa.',
        deliverables: [
          'Impugnação anual do FAP com base estatística e jurídica',
          'Descaracterização de nexo acidentário indevido',
          'Recuperação administrativa e judicial de créditos',
        ],
      },
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'edilson-conceicao',
    name: 'Dr. Edilson José da Conceição',
    role: 'Sócio Fundador',
    specialty: 'Direito Trabalhista Empresarial',
    oab: 'OAB/SP 234.263',
    experienceYears: '22 anos de atuação',
    image: '/src/assets/images/partner_edilson_conceicao_1796857490108.jpg',
    shortBio:
      'Lidera a área de contencioso estratégico corporativo e negociações sindicais, assessorando grupos industriais, redes varejistas e empresas de logística em todo o país.',
    credentials: [
      'Mestre em Direito do Trabalho pela Pontifícia Universidade Católica de São Paulo (PUC-SP)',
      'Especialista em Direito Empresarial e Relações Sindicais pela FGV Direito SP',
      'Membro da Comissão de Direito do Trabalho Empresarial da OAB/SP',
    ],
    focusAreas: [
      'Defesa em Ações Civis Públicas',
      'Acordos Coletivos e Reestruturações',
      'Sustentação Oral nos TRTs e TST',
    ],
  },
  {
    id: 'camila-vasconcelos',
    name: 'Dra. Camila Nogueira Vasconcelos',
    role: 'Sócia Coordenadora',
    specialty: 'Direito Previdenciário',
    oab: 'OAB/SP 261.904',
    experienceYears: '14 anos de experiência',
    image: '/src/assets/images/partner_camila_1796856851935.jpg',
    shortBio:
      'Coordena os núcleos de Planejamento Previdenciário Executivo, aposentadorias especiais e ações revisionais nos Tribunais Regionais Federais.',
    credentials: [
      'Especialista em Direito Previdenciário pela Escola Paulista de Direito (EPD)',
      'Pós-graduada em Cálculos Previdenciários e Atuária Aplicada',
      'Palestrante e articulista sobre regras de transição e aposentadoria médica',
    ],
    focusAreas: [
      'Planejamento Previdenciário de Alta Renda',
      'Aposentadoria Especial (PPP/LTCAT)',
      'Revisões de Benefícios e CRPS',
    ],
  },
  {
    id: 'luiz-fernando-silva',
    name: 'Dr. Luiz Fernando Silva',
    role: 'Sócio',
    specialty: 'Compliance Trabalhista e Previdenciário',
    oab: 'OAB/SP 312.488',
    experienceYears: '11 anos de experiência',
    image: '/src/assets/images/partner_rodrigo_1796856850958.jpg',
    shortBio:
      'Especialista na interface trabalhista-previdenciária corporativa, atuando em auditorias preventivas, defesa em autos de infração e contestação de FAP e NTEP.',
    credentials: [
      'Especialista em Direito Processual do Trabalho pela Universidade de São Paulo (USP)',
      'MBA em Gestão de Riscos Corporativos e Compliance Trabalhista',
      'Coordenador de projetos de adequação trabalhista para médias e grandes empresas',
    ],
    focusAreas: [
      'Auditoria e Compliance Trabalhista',
      'Impugnação de FAP, RAT e NTEP',
      'Due Diligence em Fusões e Aquisições',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'depoimento-logistica',
    clientName: 'Marcos Aurélio Tavares',
    role: 'Diretor de Recursos Humanos',
    organization: 'Grupo Logística Paulista S.A.',
    area: 'Direito Trabalhista Empresarial',
    challenge: 'Alto volume de reclamações envolvendo jornada externa e terceirização de frota.',
    outcomeMetric: 'Redução de 42% no passivo trabalhista provisionado em 18 meses',
    quote:
      'Antes da EJC Advogados, tratávamos cada processo de forma reativa. A equipe estruturou nossa auditoria de jornada, revisou contratos de terceiros e unificou a defesa nos tribunais. O impacto no balanço foi mensurável já no segundo semestre.',
  },
  {
    id: 'depoimento-medica',
    clientName: 'Dra. Helena Cristina Mendonça',
    role: 'Médica Cirurgiã',
    organization: 'Corpo Clínico — Hospital Santa Catarina',
    area: 'Direito Previdenciário',
    challenge: 'Indeferimento de aposentadoria especial no INSS por falhas técnicas em múltiplos PPPs.',
    outcomeMetric: 'Concessão integral do benefício com pagamento retroativo de 26 meses',
    quote:
      'Tive dois pedidos negados pelo INSS por inconsistências documentais de hospitais onde atuei nos anos 2000. A Dra. Camila e sua equipe reconstruíram toda a prova técnica, retificaram os laudos e obtiveram a concessão integral na Justiça Federal.',
  },
  {
    id: 'depoimento-metalurgica',
    clientName: 'Ricardo Albuquerque',
    role: 'Diretor Financeiro (CFO)',
    organization: 'Metalúrgica Vale do Paraíba Ltda.',
    area: 'Direito Trabalhista Empresarial',
    challenge: 'Elevação abrupta do FAP e autuações previdenciárias sobre benefícios concedidos.',
    outcomeMetric: 'Economia anual recorrente de R$ 680 mil na folha de pagamento',
    quote:
      'A atuação conjunta da EJC nas frentes trabalhista e previdenciária permitiu impugnar nexos acidentários indevidos e revisar o cálculo do nosso FAP. Recuperamos a previsibilidade de caixa com total segurança documental.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'auditoria-preventiva-passivo-trabalhista',
    title: 'Passivo trabalhista oculto: como a auditoria preventiva reduz condenações em jornada e terceirização',
    category: 'Trabalhista Empresarial',
    date: '04 de Dezembro de 2026',
    readTime: '6 min de leitura',
    authorName: 'Dr. Edilson José da Conceição',
    authorRole: 'Sócio Fundador · OAB/SP 234.263',
    image: '/src/assets/images/blog_trabalhista_1796856852642.jpg',
    imageAlt: 'Dossiê de compliance jurídico corporativo e caneta-tinteiro sobre mesa escura',
    excerpt:
      'Muitas empresas só descobrem falhas em controles de ponto, comissionamento e contratos de terceirização quando a execução judicial atinge o caixa. Veja como estruturar uma matriz de prevenção.',
    targetArea: 'compliance',
    sections: [
      {
        heading: 'Por que o passivo silencioso custa mais do que o contencioso visível',
        paragraphs: [
          'No ambiente corporativo brasileiro, a maioria das condenações trabalhistas de alto valor não nasce de conflitos isolados, mas de rotinas operacionais repetidas diariamente sem validação jurídica. Controles de ponto britânicos, pagamento de premiações sem critério objetivo e funções de confiança mal formalizadas acumulam risco por até cinco anos.',
          'Quando essas falhas se convertem em reclamações seriadas ou em fiscalizações do Ministério do Trabalho e Emprego, a empresa perde margem de negociação e passa a enfrentar bloqueios financeiros e reflexos previdenciários sobre toda a folha.',
        ],
      },
      {
        heading: 'Os três pilares de uma auditoria trabalhista eficaz',
        paragraphs: [
          'Uma auditoria orientada a resultado não se limita a revisar minutas contratuais. Ela cruza a prática operacional de cada unidade com a jurisprudência atualizada dos Tribunais Regionais do Trabalho e do TST.',
          'Em primeiro lugar, avaliamos a aderência dos registros de ponto e das escalas de trabalho, garantindo consistência entre sistemas internos, catracas e recibos de pagamento. Em seguida, auditamos contratos de prestação de serviços e terceirização quanto à ausência de subordinação direta. Por fim, estruturamos dossiês de defesa padronizados para que os prepostos tenham segurança técnica em audiência.',
        ],
      },
      {
        heading: 'Impacto direto na governança e no valuation da empresa',
        paragraphs: [
          'Empresas que mantêm compliance trabalhista ativo reduzem significativamente a necessidade de provisionamento contábil imobilizado e chegam a rodadas de investimento ou operações de fusão e aquisição com passivos mapeados e sob controle.',
        ],
      },
    ],
    keyTakeaways: [
      'Revise semestralmente a coerência entre ponto eletrônico, escalas e folha de pagamento.',
      'Documente formalmente metas de premiação e atribuições reais de cargos de gestão.',
      'Exija comprovação mensal de regularidade trabalhista e previdenciária de fornecedores terceirizados.',
    ],
  },
  {
    id: 'planejamento-previdenciario-regras-transicao',
    title: 'Regras de transição do INSS e Planejamento Previdenciário: quando vale aguardar para maximizar o benefício',
    category: 'Direito Previdenciário',
    date: '27 de Novembro de 2026',
    readTime: '5 min de leitura',
    authorName: 'Dra. Camila Nogueira Vasconcelos',
    authorRole: 'Sócia Coordenadora · OAB/SP 261.904',
    image: '/src/assets/images/blog_previdenciario_1796856853120.jpg',
    imageAlt: 'Fachada arquitetônica moderna de tribunal em pedra calcária e vidro sob luz da manhã',
    excerpt:
      'Pedir a aposentadoria na primeira data disponível pode significar uma perda vitalícia superior a 30% na renda mensal. Entenda como o cálculo comparativo evita prejuízos irreversíveis.',
    targetArea: 'planejamento',
    sections: [
      {
        heading: 'O risco de requerer o benefício sem simulação técnica',
        paragraphs: [
          'Após a Reforma da Previdência, o segurado passou a conviver com diferentes regras de transição — pedágio de 50%, pedágio de 100%, sistema de pontos e idade mínima progressiva — cada qual com fórmula própria de cálculo e requisitos específicos.',
          'Na prática, simuladores automáticos não identificam vínculos sem data de saída no CNIS, períodos concomitantes não somados corretamente ou contribuições abaixo do mínimo que precisam de complementação. Um pedido protocolado sem saneamento prévio cristaliza um valor mensal inferior pelo resto da vida.',
        ],
      },
      {
        heading: 'Como o planejamento analisa o retorno financeiro (ROI previdenciário)',
        paragraphs: [
          'No planejamento previdenciário completo, analisamos não apenas a data em que o direito é atingido, mas o fluxo de caixa acumulado ao longo de 15 a 20 anos. Em diversos casos, contribuir por mais alguns meses no teto ou aguardar a regra do pedágio de 100% eleva a renda inicial o suficiente para compensar em poucos anos os meses não recebidos.',
          'Para empresários, médicos, engenheiros e executivos que contribuíram parte da vida como autônomos e parte como CLT, o alinhamento prévio das guias evita recolhimentos desnecessários que não aumentam o coeficiente final.',
        ],
      },
    ],
    keyTakeaways: [
      'Audite o CNIS com antecedência mínima de 24 meses antes da data prevista de aposentadoria.',
      'Compare o valor acumulado do benefício em todas as regras de transição antes do protocolo.',
      'Verifique se há períodos especiais ou rurais que podem antecipar a elegibilidade sem redutor.',
    ],
  },
  {
    id: 'contestacao-fap-ntep-folha-empresarial',
    title: 'Contestação do FAP e NTEP: estratégias jurídicas para reduzir a tributação previdenciária sobre a folha',
    category: 'Trabalhista Empresarial',
    date: '14 de Novembro de 2026',
    readTime: '7 min de leitura',
    authorName: 'Dr. Luiz Fernando Silva',
    authorRole: 'Sócio · OAB/SP 312.488',
    excerpt:
      'Erros no enquadramento de benefícios por incapacidade e falhas estatísticas no cálculo do Fator Acidentário de Prevenção podem dobrar a alíquota do RAT sem que a empresa perceba.',
    targetArea: 'trabalhista',
    sections: [
      {
        heading: 'A conexão direta entre saúde ocupacional e carga tributária',
        paragraphs: [
          'O Fator Acidentário de Prevenção (FAP) multiplica a alíquota base do Risco Ambiental do Trabalho (RAT — de 1%, 2% ou 3%) por um índice que varia de 0,5000 a 2,0000. Na prática, uma empresa com índice desfavorável pode pagar o dobro da contribuição previdenciária destinada ao custeio acidentário sobre toda a sua folha de salários.',
          'Grande parte dessa distorção ocorre quando o INSS concede benefícios acidentários (espécie B91) por presunção estatística do Nexo Técnico Epidemiológico (NTEP) ou inclui no cálculo vínculos de empregados já desligados, acidentes de trajeto sem nexo ou afastamentos que não decorreram da atividade laboral.',
        ],
      },
      {
        heading: 'Prazos administrativos e recuperação de valores pagos a maior',
        paragraphs: [
          'A contestação administrativa do FAP ocorre em janela anual específica, normalmente no mês de novembro, exigindo cruzamento detalhado de dados do eSocial, CATs e benefícios concedidos. Quando o prazo administrativo se encerra ou há indeferimento injustificado, a via judicial permite afastar inclusões indevidas e pleitear a restituição dos últimos cinco anos.',
        ],
      },
    ],
    keyTakeaways: [
      'Acompanhe mensalmente os afastamentos por auxílio-doença no portal do eSocial e conteste o NTEP em até 15 dias.',
      'Audite o extrato anual do FAP assim que publicado para verificar benefícios duplicados ou sem nexo.',
      'Integre as áreas de RH, Medicina do Trabalho e Jurídico para impedir que erros operacionais virem tributo permanente.',
    ],
  },
  {
    id: 'aposentadoria-especial-ppp-eletronico-ltcat',
    title: 'Aposentadoria Especial e PPP eletrônico: cuidados essenciais na comprovação de agentes nocivos',
    category: 'Direito Previdenciário',
    date: '30 de Outubro de 2026',
    readTime: '5 min de leitura',
    authorName: 'Dra. Camila Nogueira Vasconcelos',
    authorRole: 'Sócia Coordenadora · OAB/SP 261.904',
    excerpt:
      'Com a obrigatoriedade do Perfil Profissiográfico Previdenciário em meio digital via eSocial, inconsistências de códigos e ausência de LTCAT atualizado têm motivado indeferimentos automáticos.',
    targetArea: 'previdenciario',
    sections: [
      {
        heading: 'O novo rigor probatório na era do PPP digital',
        paragraphs: [
          'Desde a consolidação dos eventos de Saúde e Segurança no Trabalho (SST) no eSocial, a análise do INSS tornou-se fortemente automatizada. Pequenas divergências entre o código de agente nocivo informado no evento S-2240, a descrição das atividades reais e a indicação do responsável técnico pelos registros ambientais podem bloquear o reconhecimento do tempo especial.',
          'Além disso, tanto o trabalhador que busca a aposentadoria especial quanto a empresa obrigada a fornecer o documento precisam assegurar que o Laudo Técnico das Condições Ambientais do Trabalho (LTCAT) esteja devidamente atualizado e assinado por profissional habilitado.',
        ],
      },
      {
        heading: 'Como agir diante de documentos incompletos ou empresas extintas',
        paragraphs: [
          'Quando o empregador anterior encerrou atividades ou deixou de emitir o PPP corretamente, o segurado não perde o direito automaticamente. É possível utilizar provas emprestadas, laudos periciais judiciais realizados na Justiça do Trabalho, documentos sindicais e perícia técnica por similaridade no processo previdenciário.',
        ],
      },
    ],
    keyTakeaways: [
      'Solicite o PPP atualizado sempre ao encerrar qualquer vínculo contratual com exposição a agentes físicos, químicos ou biológicos.',
      'Confira se há indicação expressa da metodologia de medição e da ineficácia ou eficácia do EPI.',
      'Em caso de empresa baixada na Receita Federal, reúna laudos trabalhistas ou perícias por similaridade.',
    ],
  },
];
