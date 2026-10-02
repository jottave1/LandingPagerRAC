import localLogo from '../assets/images/logo_real_assessoria.jpg';

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  highlight?: string;
  tag: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  segment: string;
  avatar: string;
  quote: string;
  outcome: string;
  metric: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  category: string;
  sourceName: string;
  sourceUrl: string;
  content: string[];
  keyTakeaways: string[];
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
}

export const COMPANY_INFO = {
  name: 'Real Assessoria Contábil',
  logoUrl: localLogo,
  logoRemoteUrl: 'https://i.postimg.cc/x8WM4pG8/LOGO-E-MAIL-jpg.jpg',
  address: 'Rua Batista de Carvalho 12-72',
  city: 'Bauru, SP',
  phoneDisplay: '(14) 99772-7466',
  phoneRaw: '5514997727466',
  email: 'real.contador@yahoo.com.br',
  hours: 'Segunda a Sexta: 08:00 às 18:00',
  crc: 'CRC-SP 2SP034821/O-4',
  whatsappUrl: 'https://wa.me/5514997727466?text=Ol%C3%A1%2C%20gostaria%20de%20um%20diagn%C3%B3stico%20cont%C3%A1bil%20para%20minha%20empresa.',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Batista+de+Carvalho+12-72+Bauru+SP',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'abertura-migracao',
    category: 'Constituição & Migração',
    title: 'Abertura e Migração de Empresas',
    subtitle: 'Processo ágil, sem burocracia e com honorários de abertura 100% bonificados.',
    description: 'Cuidamos de toda a legalização: Viabilidade, Junta Comercial, Receita Federal, Prefeitura e órgãos de classe, garantindo a escolha do CNAE ideal para você não pagar imposto a mais desde o primeiro dia.',
    deliverables: [
      'Análise prévia de viabilidade de endereço e atividades',
      'Definição precisa do enquadramento tributário inicial',
      'Elaboração de Contrato Social personalizado',
      'Alvará de funcionamento e inscrições fiscais completas',
      'Transição suave se você já possui contador, sem interrupção operacional'
    ],
    idealFor: 'Novos empreendedores e empresas insatisfeitas com o atendimento do contador atual.',
    highlight: 'Abertura Grátis no Plano Anual',
    tag: 'Legalização'
  },
  {
    id: 'gestao-tributaria',
    category: 'Planejamento Tributário',
    title: 'Gestão Fiscal & Elisão Tributária',
    subtitle: 'Auditoria contínua para pagar apenas o mínimo legal de impostos.',
    description: 'Estudo aprofundado entre Simples Nacional, Lucro Presumido e Lucro Real. Aplicamos benefícios fiscais, regimes especiais e regras como o Fator R para prestadores de serviço.',
    deliverables: [
      'Simulação periódica comparativa de regimes tributários',
      'Apuração rigorosa de tributos federais, estaduais e municipais',
      'Recuperação de créditos fiscais e ICMS-ST',
      'Blindagem contra autuações e notificações da Receita',
      'Planejamento de pró-labore e distribuição de lucros isenta'
    ],
    idealFor: 'Empresas em expansão que querem estancar o vazamento financeiro em guias de impostos.',
    highlight: 'Economia Comprovada',
    tag: 'Estratégia Fiscal'
  },
  {
    id: 'recuperacao-tributaria',
    category: 'Recuperação Fiscal',
    title: 'Recuperação de Créditos Tributários',
    subtitle: 'Dinheiro direto de volta para o caixa através de auditoria dos últimos 5 anos.',
    description: 'Varredura fiscal eletrônica para identificar e restituir impostos pagos indevidamente ou a maior (como PIS/COFINS monofásico e ICMS-ST), com crédito compensado administrativamente em poucos dias.',
    deliverables: [
      'Auditoria retroativa sem custo inicial dos últimos 60 meses de notas fiscais',
      'Identificação de itens monofásicos e substituição tributária (ICMS-ST)',
      'Protocolo de restituição ou compensação direta junto à Receita Federal',
      'Segurança jurídica e conformidade integral com a legislação tributária',
      'Honorários baseados no êxito (sucesso) sobre o montante recuperado'
    ],
    idealFor: 'Empresas do Simples Nacional ou Lucro Presumido que revendem produtos (farmácias, autopeças, bares, mercados e comércio em geral).',
    highlight: 'Dinheiro no Caixa',
    tag: 'Restituição'
  },
  {
    id: 'departamento-pessoal',
    category: 'Gestão de Pessoas & RH',
    title: 'Folha de Pagamento & eSocial',
    subtitle: 'Segurança trabalhista irrestrita para proteger seu patrimônio.',
    description: 'Gestão completa das relações trabalhistas, admissões, rescisões, férias, folhas de pagamento e conformidade total com o eSocial e convenções coletivas sindicais.',
    deliverables: [
      'Processamento de folha de pagamento e encargos (INSS, FGTS, IRRF)',
      'Gestão de admissões, afastamentos e homologações rescisórias',
      'Orientação preventiva sobre normas trabalhistas e convenções sindicais',
      'Envio tempestivo de todos os eventos periódicos do eSocial',
      'Assessoria em medicina e segurança do trabalho (LTCAT/PCMSO)'
    ],
    idealFor: 'Empresas com equipe contratada sob CLT, estagiários ou autônomos.',
    highlight: 'Zero Passivo Trabalhista',
    tag: 'Conformidade Trabalhista'
  },
  {
    id: 'contabilidade-consultiva',
    category: 'Consultoria Estratégica',
    title: 'Contabilidade Consultiva & DRE',
    subtitle: 'Números traduzidos em clareza para tomadas de decisão inteligentes.',
    description: 'Transformamos balancetes frios em diagnósticos claros de rentabilidade. Apresentamos margem de contribuição, ponto de equilíbrio e índice de liquidez para direcionar seus investimentos.',
    deliverables: [
      'DRE Gerencial e Balanço Patrimonial comentados',
      'Reuniões periódicas de alinhamento com seu contador consultor',
      'Análise de precificação e rentabilidade por produto/serviço',
      'Projeções de capacidade de endividamento e valuation preliminar',
      'Apoio em captação de recursos e linhas de crédito bancárias'
    ],
    idealFor: 'Diretores e sócios que exigem inteligência estratégica e não apenas cumprimento burocrático.',
    highlight: 'Visão de Futuro',
    tag: 'Decisões Assertivas'
  },
  {
    id: 'regularizacao-certidoes',
    category: 'Regularização & Auditoria',
    title: 'Regularização Fiscal & Parcelamentos',
    subtitle: 'Recupere a tranquilidade e a Certidão Negativa de Débitos (CND).',
    description: 'Diagnóstico minucioso de pendências no e-CAC, dívida ativa da União e prefeituras. Estruturação dos melhores parcelamentos fiscais para desinterditar seu CNPJ.',
    deliverables: [
      'Auditoria de pendências fiscais federais, estaduais e municipais',
      'Emissão e monitoramento contínuo de CNDs',
      'Adesão e consolidação a programas de transação tributária e parcelamento',
      'Retificação de declarações fiscais defasadas',
      'Desbloqueio de certidões para participação em licitações e concorrências'
    ],
    idealFor: 'Empresas com pendências fiscais que precisam de crédito ou licitar.',
    highlight: 'CND na Mão',
    tag: 'Conformidade Legal'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: '1',
    name: 'Carlos Eduardo Mendes',
    role: 'Sócio-Fundador',
    company: 'Nexus Soluções Digitais',
    segment: 'Tecnologia / TI',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    quote: 'Estávamos pagando 15,5% de alíquota no Simples sem necessidade. A equipe da Real Assessoria Contábil reestruturou nosso Fator R e reduziu nossa carga para 6%. Apenas nessa ação economizamos mais de R$ 50 mil em 12 meses.',
    outcome: 'Redução de 15,5% para 6% no Simples',
    metric: 'R$ 54.000 / ano economizados'
  },
  {
    id: '2',
    name: 'Dra. Mariana Vasconcellos',
    role: 'Diretora Clínica',
    company: 'Clínica Integrada OdontoLife',
    segment: 'Saúde & Clínicas',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
    quote: 'A troca de escritório foi a melhor decisão para nossa clínica. O atendimento é ágil no WhatsApp, nunca perdi um prazo e o BPO financeiro tirou um peso enorme das minhas costas nos fins de semana.',
    outcome: 'Terceirização completa do financeiro',
    metric: '18 horas/semana economizadas'
  },
  {
    id: '3',
    name: 'Roberto Silveira',
    role: 'Diretor Geral',
    company: 'Distribuidora Central Paulista',
    segment: 'Comércio Atacadista',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    quote: 'Empresa atacadista tem uma complexidade absurda com Substituição Tributária (ICMS-ST). A Real não só saneou nosso cadastro de mercadorias como recuperou créditos retroativos que nos deram fôlego para abrir nova filial.',
    outcome: 'Auditoria fiscal e recuperação de créditos',
    metric: 'R$ 118.000 recuperados em ICMS'
  },
  {
    id: '4',
    name: 'Beatriz Almeida Prado',
    role: 'Fundadora',
    company: 'Studio Prado Arquitetura & Interiores',
    segment: 'Prestação de Serviços',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    quote: 'Abri minha empresa com eles em poucos dias sem ter que ir em cartório ou prefeitura. A clareza dos relatórios mensais me permite precificar meus projetos com segurança e saber exatamente minha margem de lucro.',
    outcome: 'Abertura em 4 dias úteis',
    metric: '100% de clareza na margem de lucro'
  }
];

export const GALLERY_DATA: GalleryPhoto[] = [
  {
    id: '1',
    title: 'Consultoria Estratégica & Fiscal',
    category: 'Atendimento Consultivo',
    caption: 'Reuniões presenciais e estruturadas em nossa sede na Rua Batista de Carvalho para planejar o crescimento da sua empresa.',
    src: '/src/assets/images/team_consulting_client_1790786508910.jpg'
  },
  {
    id: '2',
    title: 'Infraestrutura Tecnológica e Moderna',
    category: 'Nossa Sede',
    caption: 'Espaço climatizado, colaborativo e preparado para atender você com o máximo de conforto e confidencialidade.',
    src: '/src/assets/images/office_gallery_workspace_1790786498256.jpg'
  },
  {
    id: '3',
    title: 'BPO Financeiro e Inteligência de Dados',
    category: 'Operação Digital',
    caption: 'Softwares integrados em nuvem para acompanhamento em tempo real das suas métricas financeiras e fiscais.',
    src: '/src/assets/images/bpo_finance_analytics_1790786518239.jpg'
  },
  {
    id: '4',
    title: 'Ambiente Executivo Acolhedor',
    category: 'Estrutura',
    caption: 'Salas privativas para assinatura de contratos, planejamento societário e blindagem patrimonial de sócios.',
    src: '/src/assets/images/hero_accounting_firm_1790786416178.jpg'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'reforma-tributaria-impactos',
    title: 'Reforma Tributária (IBS e CBS): O que sua empresa deve começar a ajustar agora',
    excerpt: 'Com a unificação dos tributos sobre consumo, negócios do setor de serviços e comércio precisam entender o período de transição e o impacto nas margens.',
    readTime: '5 min de leitura',
    date: 'Outubro 2026',
    category: 'Tributário',
    sourceName: 'Ministério da Fazenda',
    sourceUrl: 'https://www.gov.br/fazenda/pt-br/assuntos/reforma-tributaria',
    content: [
      'A transição para o IBS (Imposto sobre Bens e Serviços) e a CBS (Contribuição sobre Bens e Serviços) entra em fases decisivas. Empresas que não prepararem seus sistemas de faturamento e classificação fiscal correm risco de perda de competitividade.',
      'O principal ponto de atenção reside no creditamento irrestrito de insumos. Enquanto anteriormente certos serviços não geravam crédito, a não-cumulatividade plena exigirá parametrização contábil rigorosa para garantir a tomada integral de créditos.',
      'Nossa assessoria tributária já atua na revisão prévia de custos de fornecedores para que nossos clientes mantenham a lucratividade durante todo o calendário de transição.'
    ],
    keyTakeaways: [
      'Mapeamento completo dos insumos e créditos elegíveis',
      'Revisão dos contratos com clientes com cláusulas de repasse tributário',
      'Parametrização antecipada de sistemas de ERP e emissão de notas'
    ]
  },
  {
    id: 'fator-r-simples-nacional',
    title: 'Fator R no Simples Nacional: Como reduzir legalmente o imposto de 15,5% para 6%',
    excerpt: 'Entenda a regra legal que permite a prestadores de serviços de tecnologia, consultoria e saúde migrarem do Anexo V para o Anexo III.',
    readTime: '4 min de leitura',
    date: 'Outubro 2026',
    category: 'Economia Fiscal',
    sourceName: 'Receita Federal',
    sourceUrl: 'https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/pgdas-d-e-defis/simples-nacional',
    content: [
      'Diversas atividades intelectuais e técnicas são enquadradas inicialmente no Anexo V do Simples Nacional, iniciando com uma alíquota pesada de 15,5%.',
      'No entanto, a legislação prevê que, se a razão entre a folha de pagamento (incluindo pró-labore dos sócios e encargos) e a receita bruta dos últimos 12 meses for igual ou superior a 28%, a empresa passa a ser tributada pelo Anexo III, com alíquota inicial de apenas 6%.',
      'Na Real Assessoria Contábil, fazemos o monitoramento mensal dessa relação matemática para garantir que você permaneça no enquadramento mais econômico sem surpresas.'
    ],
    keyTakeaways: [
      'Economia imediata de mais de 9 pontos percentuais na alíquota de imposto',
      'Ajuste inteligente entre pró-labore e distribuição de lucros',
      'Acompanhamento mês a mês da proporção dos últimos 12 meses'
    ]
  },
  {
    id: 'bpo-financeiro-vs-interno',
    title: 'BPO Financeiro vs Departamento Interno: Análise comparativa de custos e segurança',
    excerpt: 'Descubra por que contratar um time terceirizado especializado em finanças custa até 70% menos do que manter funcionários CLT para o setor.',
    readTime: '6 min de leitura',
    date: 'Setembro 2026',
    category: 'Gestão Financeira',
    sourceName: 'Sebrae Nacional',
    sourceUrl: 'https://sebrae.com.br/sites/PortalSebrae/artigos/gestao-financeira',
    content: [
      'Contratar um assistente financeiro próprio envolve salário, encargos trabalhistas (INSS, FGTS), 13º, férias, equipamentos, licenças de software e custos de rescisão em caso de rotatividade.',
      'Com o BPO Financeiro da Real Assessoria Contábil, você conta com uma equipe multidisciplinar treinada, processos padronizados de conferência dupla contra fraudes e software de ponta incluso no pacote.',
      'O empresário passa a receber relatórios gerenciais consolidados sem precisar gastar horas checando extratos ou cobrando boletos vencidos.'
    ],
    keyTakeaways: [
      'Redução média de até 70% nos custos operacionais com pessoal administrativo',
      'Conferência cruzada diária que elimina riscos de desvios e erros de digitação',
      'Alinhamento direto entre conciliação financeira e apuração contábil'
    ]
  },
  {
    id: 'exclusao-simples-dividas',
    title: 'Exclusão do Simples Nacional por Dívidas: Como regularizar no e-CAC e manter o CNPJ',
    excerpt: 'A Receita Federal notifica empresas com pendências tributárias. Saiba como parcelar dívidas e evitar a perda do regime simplificado.',
    readTime: '5 min de leitura',
    date: 'Setembro 2026',
    category: 'Regularização Fiscal',
    sourceName: 'Portal e-CAC / RFB',
    sourceUrl: 'https://cav.receita.fazenda.gov.br/',
    content: [
      'Todos os anos, a Receita Federal e as Secretarias de Fazenda Estaduais emitem Termos de Exclusão do Simples Nacional para empresas com débitos em aberto.',
      'A exclusão do regime simplificado obriga a empresa a recolher impostos pelo Lucro Presumido ou Real, gerando aumentos dramáticos na carga tributária e perda de competitividade.',
      'Na Real Assessoria Contábil, fazemos o levantamento imediato de todos os débitos no e-CAC, aderimos aos melhores programas de parcelamento ou transação tributária e emitimos a CND em tempo recorde.'
    ],
    keyTakeaways: [
      'Varredura prévia de notificações na caixa postal do e-CAC',
      'Adesão aos programas de parcelamento ordinário e especial',
      'Manutenção preventiva do Simples Nacional sem interrupção de notas'
    ]
  },
  {
    id: 'distribuicao-lucros-isenta',
    title: 'Distribuição de Lucros Isenta de IR: Regras de ouro para os sócios não caírem na malha fina',
    excerpt: 'Retirar lucros sem pagar imposto de renda é um direito dos sócios, desde que a contabilidade formal esteja rigorosamente em dia.',
    readTime: '4 min de leitura',
    date: 'Agosto 2026',
    category: 'Planejamento Societário',
    sourceName: 'Conselho Federal de Contabilidade',
    sourceUrl: 'https://cfc.org.br/',
    content: [
      'A distribuição de lucros é um dos maiores benefícios tributários para os sócios de empresas no Brasil, sendo atualmente 100% isenta de cobrança de Imposto de Renda Pessoa Física (IRPF).',
      'Porém, para usufruir da isenção total sobre valores acima da presunção de lucro, a empresa precisa ter contabilidade regular com escrituração contábil (balanço e DRE assinados por contador habilitado).',
      'Além disso, a empresa não pode ter débitos tributários com a Seguridade Social. Nossa equipe garante toda a documentação comprobatória para blindar sua declaração de imposto de renda.'
    ],
    keyTakeaways: [
      'Necessidade de escrituração contábil formal e balanço atualizado',
      'Regularidade fiscal com a Previdência Social como pré-requisito',
      'Diferença entre pró-labore (tributado) e lucro distribuído (isento)'
    ]
  },
  {
    id: 'recuperacao-monofasico-pis-cofins',
    title: 'Recuperação de PIS/COFINS Monofásico: Dinheiro de volta para farmácias, mercados e autopeças',
    excerpt: 'Descubra como empresas do Simples Nacional recuperam até centenas de milhares de reais pagos indevidamente na revenda de produtos monofásicos.',
    readTime: '5 min de leitura',
    date: 'Agosto 2026',
    category: 'Restituição Fiscal',
    sourceName: 'Portal Tributário',
    sourceUrl: 'https://www.portaltributario.com.br/artigos/monofasico.htm',
    content: [
      'No regime monofásico, os tributos de PIS e COFINS são recolhidos de forma concentrada pelo fabricante ou importador. Por isso, quando o comércio revende esses produtos, ele não deve pagar PIS/COFINS novamente.',
      'Na prática, a imensa maioria das pequenas e médias empresas calcula a guia do Simples sobre o faturamento total sem segregar os itens monofásicos, pagando imposto em duplicidade mês após mês.',
      'Nossa equipe realiza uma auditoria eletrônica gratuita de todas as notas fiscais emitidas nos últimos 60 meses, apura o montante pago a maior e solicita a restituição administrativa direto na conta bancária da sua empresa em até 60 dias.'
    ],
    keyTakeaways: [
      'Direito de restituição administrativa dos últimos 5 anos de impostos',
      'Aplicável a farmácias, autopeças, pet shops, perfumarias, mercados e bares',
      'Auditoria sem custo inicial: você só paga sobre o resultado obtido'
    ]
  },
  {
    id: 'pj-ou-clt-cuidados',
    title: 'Contratação PJ vs CLT: Como estruturar contratos e evitar passivos trabalhistas',
    excerpt: 'A terceirização de serviços e contratação de PJs exige atenção à subordinação jurídica e habitualidade para não gerar riscos judiciais.',
    readTime: '6 min de leitura',
    date: 'Julho 2026',
    category: 'Gestão Trabalhista',
    sourceName: 'Tribunal Superior do Trabalho',
    sourceUrl: 'https://www.tst.jus.br/',
    content: [
      'A pejotização sem planejamento adequado é um dos motivos mais frequentes de processos na Justiça do Trabalho. A caracterização de vínculo empregatício ocorre quando há habitualidade, subordinação direta e pessoalidade.',
      'Orientamos as empresas clientes a estruturarem contratos de prestação de serviços claros, com entregas por marcos ou projetos, sem exigência de exclusividade ou controle rígido de ponto para parceiros PJ.',
      'Dessa forma, sua empresa ganha flexibilidade operacional sem criar uma bomba-relógio de passivos trabalhistas.'
    ],
    keyTakeaways: [
      'Definição clara de autonomia e escopo de entrega no contrato PJ',
      'Eliminação de controle de ponto e subordinação para terceirizados',
      'Conformidade integral com a jurisprudência atual do STF'
    ]
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Troca de Contador',
    question: 'Como funciona a troca de contador? É complicado ou interrompe minhas atividades?',
    answer: 'É extremamente simples e sem dor de cabeça! Cuidamos de 100% do processo de transição. Solicitamos o termo de transferência ao seu contador anterior, fazemos a checagem de todas as certidões e livros fiscais, sem que sua empresa pare de operar ou emitir notas por um único minuto.'
  },
  {
    id: 'faq-2',
    category: 'Abertura de Empresa',
    question: 'A abertura da minha empresa é realmente gratuita?',
    answer: 'Sim! Os honorários contábeis para o processo de abertura de CNPJ na Real Assessoria Contábil são 100% bonificados para clientes que contratam nosso plano de assessoria mensal anual. Você arca apenas com as taxas oficiais dos órgãos públicos (como Junta Comercial e taxa municipal de fiscalização).'
  },
  {
    id: 'faq-3',
    category: 'Atendimento & Suporte',
    question: 'Como funciona o atendimento no dia a dia? Vou falar com um robô ou com uma pessoa?',
    answer: 'Você tem um contador consultor dedicado à sua conta! Nosso atendimento é humanizado, ágil e direto pelo WhatsApp, telefone (14) 99772-7466 ou presencialmente em nosso escritório na Rua Batista de Carvalho 12-72. Sem filas ou tickets intermináveis.'
  },
  {
    id: 'faq-4',
    category: 'Planejamento Tributário',
    question: 'Como a assessoria consegue reduzir os impostos da minha empresa?',
    answer: 'Através de elisão fiscal (prática 100% legal). Analisamos o CNAE mais adequado, aplicamos benefícios e deduções fiscais vigentes, calculamos a viabilidade do Fator R no Simples e comparamos se o Lucro Presumido ou Real traria menor desembolso financeiro para sua atividade.'
  },
  {
    id: 'faq-6',
    category: 'Serviços & Contratos',
    question: 'Existe fidelidade ou multa se eu precisar cancelar o serviço?',
    answer: 'Trabalhamos com transparência e confiança. Nossos contratos prezam pela satisfação contínua. Caso você queira rescindir, solicitamos apenas o aviso prévio formal de 30 dias para fecharmos as obrigações do período corrente e transferirmos a documentação em ordem.'
  }
];
