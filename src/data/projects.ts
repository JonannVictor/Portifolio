export type CaseStudy = {
  slug: string
  name: string
  tagline: string
  confidential?: string
  featured?: boolean
  image?: string
  platform?: 'web' | 'mobile'
  role: string
  goal: string
  solution: string
  techStack: string[]
  keyFeatures: string[]
  links: {
    github?: string
    demo?: string
  }
}

export const projects: CaseStudy[] = [
  {
    slug: 'medflow',
    name: 'MedFlow',
    tagline: 'Plataforma digital de saúde conectando pacientes e profissionais.',
    featured: true,
    platform: 'mobile',
    role: 'Full-Stack Developer solo',
    goal:
      'Pacientes e profissionais de saúde não tinham um lugar único para se conectar — agendar, se comunicar e pagar consultas significava lidar com ligações, planilhas e ferramentas de pagamento separadas, gerando atrito para os pacientes e sobrecarga administrativa para os profissionais.',
    solution:
      "Como único desenvolvedor, desenhei e construí uma plataforma mobile-first com jornadas dedicadas para paciente e profissional: agendamento em tempo real sem conflitos, autenticação persistente e acesso aos dados por perfil garantido com Row Level Security, além de pagamentos integrados via Mercado Pago. O resultado é um único app onde o paciente encontra um profissional, agenda um horário e paga em minutos — trocando um emaranhado de ferramentas desconectadas por um sistema seguro e pronto para produção.",
    techStack: [
      'React Native',
      'Expo',
      'TypeScript',
      'Supabase Auth',
      'PostgreSQL',
      'Node.js',
      'Express',
      'tRPC',
      'Mercado Pago',
      'Vitest',
    ],
    keyFeatures: [
      'Jornadas separadas para paciente e profissional',
      'Disponibilidade em tempo real com agendamento sem conflitos',
      'Autenticação persistente e sessões seguras',
      'Controle de acesso por perfil com Row Level Security',
      'Pagamentos integrados via Mercado Pago',
      'Testes automatizados com Vitest',
    ],
    links: {},
  },
  {
    slug: 'crm-hineni',
    name: 'CRM Hineni',
    tagline: 'CRM de vendas SaaS multi-tenant para agências e pequenas empresas.',
    confidential: 'Projeto confidencial da Agência Hineni',
    platform: 'web',
    role: 'Fundador e Full-Stack Developer na Hineni',
    goal:
      'Agências e pequenas empresas acompanhavam leads em planilhas e aplicativos de conversa, perdendo vendas porque ninguém conseguia enxergar em que ponto do funil cada lead estava.',
    solution:
      'Construí um CRM SaaS multi-tenant com isolamento de dados por organização, autenticação própria baseada em token e uma integração via API que recebe automaticamente os leads gerados pelo Jarvs Prospect — dando a cada equipe um pipeline organizado do primeiro contato ao fechamento.',
    techStack: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
    keyFeatures: [
      'Gestão de leads em todo o funil de vendas',
      'Arquitetura multi-tenant com isolamento de dados por organização',
      'Autenticação própria baseada em token',
      'Integração via API que recebe leads automaticamente do Jarvs Prospect',
    ],
    links: {},
  },
  {
    slug: 'jarvs-prospect',
    name: 'Jarvs Prospect',
    tagline: 'SaaS de geração de leads com IA para empresas brasileiras.',
    confidential: 'Projeto confidencial da Agência Hineni',
    platform: 'web',
    role: 'Full-Stack Developer solo',
    goal:
      'Encontrar clientes novos significava horas procurando empresas manualmente, caçando os contatos delas e escrevendo cada mensagem de abordagem à mão.',
    solution:
      'Construí uma plataforma full-stack que busca empresas por nicho e cidade, encontra os contatos de Instagram e WhatsApp, pontua cada lead e escreve mensagens de venda personalizadas com IA — rodando automaticamente todos os dias por um cron job agendado.',
    techStack: ['React', 'Node.js', 'SQLite', 'OpenAI API', 'Google Places API'],
    keyFeatures: [
      'Busca de empresas por nicho e cidade',
      'Descoberta de contatos (Instagram e WhatsApp)',
      'Pontuação de leads (lead scoring)',
      'Mensagens de venda personalizadas geradas por IA',
      'Automação diária via cron',
      'Exportação em CSV',
    ],
    links: {},
  },
  {
    slug: 'autopilot',
    name: 'Autopilot',
    tagline: 'Plataforma de IA que opera a presença digital de uma marca.',
    confidential: 'Projeto confidencial da Agência Hineni',
    platform: 'web',
    role: 'Full-Stack Developer solo',
    goal:
      'Marcas pequenas têm dificuldade de manter consistência online: planejar estratégia, criar conteúdo e postar no prazo toma mais tempo do que a maioria dos donos tem.',
    solution:
      'Construí uma plataforma que monta um Brand Brain para cada marca, depois gera estratégia, conteúdo e criativos, organiza tudo em um calendário de conteúdo e publica no Instagram — usando múltiplos provedores de IA (Anthropic, OpenAI e Google).',
    techStack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Vercel'],
    keyFeatures: [
      'Brand Brain que captura a voz e o posicionamento de cada marca',
      'Estratégia, conteúdo e criativos gerados por IA',
      'Calendário de conteúdo',
      'Publicação direta no Instagram',
      'IA multi-provedor (Anthropic, OpenAI, Google)',
    ],
    links: {},
  },
  {
    slug: 'devclub',
    name: 'DevClub',
    tagline: 'Site institucional de um bootcamp online de desenvolvimento web.',
    image: 'projects/devclub.jpg',
    platform: 'web',
    role: 'Frontend Developer solo',
    goal:
      'A landing page de um bootcamp precisa gerar confiança rápido cobrindo muita coisa — grade curricular, projetos reais, comunidade, mentoria, suporte de carreira, garantias — sem virar um paredão de texto que faz o visitante sair antes de se matricular.',
    solution:
      'Construí um site guiado pela rolagem com reveal animado no hero, explorador da grade nas trilhas Front-end, Back-end e Full Stack, uma narrativa de scroll quadro a quadro passando por projetos reais de alunos do código ao deploy, perfis dos instrutores, depoimentos, FAQ e seção de garantia sem risco — usando React e Framer Motion para dezenas de seções parecerem um produto premium e coeso, não uma página de vendas bagunçada.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    keyFeatures: [
      'Reveal animado no hero e storytelling ligado à rolagem',
      'Explorador da grade em múltiplas trilhas de aprendizado',
      'Narrativa de scroll "do código ao deploy" com projetos reais de alunos',
      'Seções de instrutores e depoimentos',
      'Seções de garantia sem risco e FAQ',
      'Design totalmente responsivo em tema escuro',
    ],
    links: {
      demo: 'https://devclub-vert.vercel.app/',
    },
  },
  {
    slug: 'vivamart',
    name: 'VivaMart',
    tagline: 'Experiência moderna de marketplace construída com JavaScript puro.',
    image: 'projects/vivamart.jpg',
    platform: 'web',
    role: 'Frontend Developer solo',
    goal:
      'A maioria das experiências modernas de e-commerce — busca, filtros, carrinho, checkout em etapas, recomendações personalizadas — é construída sobre frameworks pesados. O desafio era provar que o mesmo nível de capricho podia ser entregue só com a linguagem que o navegador já entende.',
    solution:
      'Construído totalmente do zero com HTML, CSS e JavaScript puro, usando arquitetura modular, roteamento por hash e estado salvo em localStorage para sustentar descoberta de produtos, favoritos, carrinho, checkout e recomendações — com localização completa PT/EN e temas claro/escuro. O resultado é um marketplace rápido e sem dependências, provando que UX forte e arquitetura limpa não exigem framework.',
    techStack: [
      'JavaScript',
      'HTML',
      'CSS',
      'LocalStorage',
      'Hash Routing',
    ],
    keyFeatures: [
      'Descoberta de produtos com sugestões de busca e filtro por categoria',
      'Gestão de favoritos e carrinho de compras',
      'Fluxo de checkout em etapas',
      'Lógica de recomendação baseada no histórico de navegação e busca',
      'Interfaces em português e inglês',
      'Temas claro/escuro com navegação mobile responsiva',
      'Estado persistente no cliente com localStorage',
    ],
    links: {
      github: 'https://github.com/JonannVictor/Loja-Ficticia',
      demo: 'https://jonannvictor.github.io/Loja-Ficticia/',
    },
  },
  {
    slug: 'drophouse',
    name: 'DropHouse',
    tagline: 'Plataforma de e-commerce full-stack para uma marca premium de streetwear.',
    image: 'projects/drophouse.jpg',
    platform: 'web',
    role: 'Full-Stack Developer na Agência Hineni',
    goal:
      'Uma marca premium de streetwear precisava vender online, mas não tinha presença digital além das redes sociais — sem loja, sem checkout e sem como aceitar pagamentos ou gerenciar produtos sem entregar uma parte de cada venda para um marketplace de terceiros.',
    solution:
      'Construí uma plataforma de e-commerce full-stack com Next.js e TypeScript, usando Supabase no backend e nos dados e Mercado Pago nos pagamentos, com foco em UX orientada a conversão, deploy em nuvem e analytics. Hoje a marca é dona do canal de vendas inteiro — da descoberta do produto ao checkout — com uma loja rápida, pronta para SEO e no ar em produção.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Mercado Pago'],
    keyFeatures: [
      'Experiência de descoberta e navegação focada em conversão',
      'Fluxo completo de checkout e pagamento com Mercado Pago',
      'Integrações com APIs externas',
      'Serviços server-side via Supabase',
      'Deploy em nuvem com analytics da aplicação',
    ],
    links: {
      demo: 'https://www.drophouse.shop/',
    },
  },
  {
    slug: 'jarvis-trader',
    name: 'Jarvis Trader',
    tagline: 'Bot autônomo de trading de cripto com gestão de risco adaptativa.',
    platform: 'web',
    role: 'Full-Stack Developer solo',
    goal:
      'Trading manual de cripto exige atenção constante às condições do mercado, disciplina para cortar o risco em sequências de perda e capacidade de reagir em segundos — três coisas que não escalam quando uma pessoa só faz tudo na mão.',
    solution:
      'Construí um bot de trading autônomo com arquitetura modular que separa detecção de mercado, pontuação de entrada e saída com IA e gestão de risco, movido por um motor de risco autoajustável que sobe o limiar de entrada e aperta o tamanho das posições automaticamente depois de sequências de perda. Junto, um dashboard React em tempo real consultando uma API Node/Express para visualizar P&L ao vivo, histórico de trades e projeções de lucro — transformando uma estratégia que exigia atenção manual constante em um sistema que roda, se adapta e reporta sozinho.',
    techStack: [
      'Node.js',
      'Express',
      'CCXT',
      'Supabase',
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Framer Motion',
    ],
    keyFeatures: [
      'Arquitetura modular do bot separando detecção de mercado, pontuação com IA, risco e estratégia',
      'Motor de risco adaptativo que aperta os limiares após sequências de perda',
      'Dashboard em tempo real com P&L ao vivo e histórico de trades',
      'Visualização de projeção de lucro',
      'Estado e dataset de trades persistentes via Supabase',
      'Conectividade com exchanges via CCXT',
    ],
    links: {},
    confidential: 'Projeto privado — código disponível sob solicitação',
  },
  {
    slug: 'hineni',
    name: 'Hineni',
    tagline: 'Site da agência e funil de aquisição de clientes do meu próprio estúdio.',
    image: 'projects/hineni.jpg',
    platform: 'web',
    role: 'Fundador e Full-Stack Developer',
    goal:
      'Empresas em crescimento precisam de sites e sistemas sob medida que funcionem juntos — software, automação, APIs e integrações — mas geralmente acabam juntando peças de freelancers e ferramentas diferentes que nunca foram feitas para conversar entre si.',
    solution:
      "Desenhei e construí o site da própria Hineni como vitrine da agência e funil de geração de leads ao mesmo tempo: páginas de serviços, fluxo de diagnóstico estratégico gratuito e um processo claro em quatro etapas, entregue em Next.js e publicado na Vercel por velocidade e confiabilidade. O site também é uma demonstração ao vivo da mesma qualidade técnica que a agência vende aos clientes — é o principal canal trazendo negócios novos no Brasil inteiro.",
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    keyFeatures: [
      'Funil de diagnóstico estratégico gratuito para geração de leads',
      'Páginas de serviços de sites sob medida, sistemas, automação, APIs e integrações',
      'Processo em quatro etapas: diagnóstico, estruturação, execução e crescimento',
      'Atendimento remoto para todo o Brasil',
      'Publicado na Vercel com Next.js para entrega rápida e confiável',
    ],
    links: {
      demo: 'https://hineni.agency/',
    },
  },
  {
    slug: 'studio97',
    name: 'Studio 97',
    tagline: 'Template premium de landing page para barbearias, feito na Hineni.',
    image: 'projects/studio97.jpg',
    platform: 'web',
    role: 'Full-Stack Developer na Hineni',
    goal:
      'Barbearias locais geralmente dependem de DM no Instagram e ligação para agendar clientes, perdendo quem só quer ver preços e serviços e marcar um horário sem esperar resposta.',
    solution:
      'Construí um template premium de landing page focado em conversão: menu de serviços com preços, galeria do espaço e dos trabalhos, depoimentos de clientes e botão de agendamento no WhatsApp em um toque com direções do Google Maps incorporadas — empacotado como template reutilizável para os clientes de barbearia e estética da Hineni. O resultado transforma a visita ao site em horário marcado com um toque, sem o dono precisar gerenciar site nenhum.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'WhatsApp API', 'Google Maps'],
    keyFeatures: [
      'Menu de serviços com preços transparentes',
      'Galeria de fotos do espaço e dos trabalhos prontos',
      'Depoimentos de clientes',
      'Chamada de agendamento no WhatsApp em um toque',
      'Direções do Google Maps incorporadas',
      'Design totalmente responsivo, mobile-first',
    ],
    links: {
      demo: 'https://modelo.hineni.agency/',
    },
  },
]
