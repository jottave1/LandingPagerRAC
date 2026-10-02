import { 
  Building2, 
  Calculator, 
  Receipt, 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Check, 
  ArrowRight,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { COMPANY_INFO } from '../data/accountingData';

interface ServicesSectionProps {
  onSelectServiceForProposal?: (serviceName: string) => void;
}

export function ServicesSection({ onSelectServiceForProposal }: ServicesSectionProps) {
  // 6 Serviços simplificados com elementos visuais na cor vermelha da Real Assessoria
  const simplifiedServices = [
    {
      id: 'abertura',
      title: 'Abertura & Troca de Contador',
      badge: 'Honorários Bonificados',
      icon: Building2,
      simpleDescription: 'Abra seu CNPJ com rapidez ou migre de contador sem dor de cabeça e com suporte presencial em Bauru.',
      items: [
        'Abertura de CNPJ e registro na Junta Comercial',
        'Escolha do regime certo para pagar menos imposto',
        'Transição sem custo se você já tem contador'
      ],
      whatsappText: 'Olá! Gostaria de abrir meu CNPJ ou migrar de contador com a Real Assessoria.'
    },
    {
      id: 'planejamento',
      title: 'Planejamento Tributário',
      badge: 'Redução Legal de Custos',
      icon: Calculator,
      simpleDescription: 'Análise minuciosa para enquadrar sua empresa no melhor regime (Simples, Presumido ou Real) e pagar só o justo.',
      items: [
        'Cálculo e emissão correta de todas as guias de impostos',
        'Redução legal de impostos através de regras fiscais',
        'Proteção contra multas e notificações da Receita'
      ],
      whatsappText: 'Olá! Gostaria de uma avaliação para reduzir os impostos da minha empresa.'
    },
    {
      id: 'recuperacao',
      title: 'Recuperação de Impostos',
      badge: 'Dinheiro de Volta no Caixa',
      icon: Receipt,
      simpleDescription: 'Revisamos os últimos 5 anos de notas para identificar impostos pagos a mais e devolver o dinheiro para a sua conta.',
      items: [
        'Auditoria gratuita das notas fiscais dos últimos 60 meses',
        'Especial para farmácias, autopeças, mercados e comércio',
        'Você só paga se houver dinheiro recuperado'
      ],
      whatsappText: 'Olá! Gostaria de saber mais sobre a recuperação de impostos dos últimos 5 anos.'
    },
    {
      id: 'rh',
      title: 'Folha de Pagamento & RH',
      badge: 'Zero Risco Trabalhista',
      icon: Users,
      simpleDescription: 'Cuidamos de tudo relacionado aos seus funcionários: contratações, holerites, férias e rescisões dentro da lei.',
      items: [
        'Emissão de folha de pagamento e holerites mensais',
        'Controle de férias, 13º salário e admissões/demissões',
        'Envio 100% correto de todas as obrigações do eSocial'
      ],
      whatsappText: 'Olá! Gostaria de uma proposta para a gestão da folha de pagamento da minha equipe.'
    },
    {
      id: 'consultoria',
      title: 'Contabilidade Consultiva & BPO',
      badge: 'Gestão Inteligente',
      icon: TrendingUp,
      simpleDescription: 'Relatórios fáceis de ler para você saber se seu negócio está lucrando, onde cortar gastos e como precificar melhor.',
      items: [
        'DRE simples que mostra o lucro real da operação',
        'Reuniões de acompanhamento com contador sênior',
        'Apoio em decisões financeiras e crédito bancário'
      ],
      whatsappText: 'Olá! Quero conhecer mais sobre a Contabilidade Consultiva da Real Assessoria.'
    },
    {
      id: 'regularizacao',
      title: 'Regularização de CNPJ & Dívidas',
      badge: 'CNPJ Limpo & Seguro',
      icon: ShieldCheck,
      simpleDescription: 'Resolvemos pendências fiscais na Receita, parcelamos dívidas e emitimos Certidões Negativas (CND) para seu negócio.',
      items: [
        'Varredura completa de pendências fiscais no e-CAC',
        'Negociação e parcelamento de débitos tributários',
        'Emissão de Certidões Negativas para licitações e bancos'
      ],
      whatsappText: 'Olá! Preciso regularizar meu CNPJ e parcelar pendências fiscais.'
    }
  ];

  return (
    <section id="servicos" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho Claro e Direto */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-50 text-red-800 border border-red-200 mb-3">
            O que fazemos por você
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Serviços contábeis simples, práticos e sem complicação
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Elimine a burocracia, reduza impostos legalmente e tenha um contador de verdade ao seu lado sempre que precisar.
          </p>
        </div>

        {/* Grade Simplificada dos 6 Serviços Principais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {simplifiedServices.map((srv) => {
            const IconComponent = srv.icon;
            return (
              <div
                key={srv.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-red-200 transition-all group"
              >
                <div>
                  {/* Topo do Card: Ícone e Badge em Vermelho Equilibrado */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-red-50 text-red-700 border border-red-200/70 transition-transform group-hover:scale-105 shadow-2xs">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-red-50 text-red-800 border border-red-200">
                      {srv.badge}
                    </span>
                  </div>

                  {/* Título do Serviço com hover em Vermelho */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2.5 group-hover:text-red-700 transition-colors">
                    {srv.title}
                  </h3>

                  {/* Descrição em linguagem simples */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                    {srv.simpleDescription}
                  </p>

                  {/* O que está incluso (com checkmarks em Vermelho Equilibrado) */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100 mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      O que está incluso:
                    </span>
                    {srv.items.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700">
                        <Check className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ação Direta no WhatsApp: Botão em Vermelho Equilibrado (red-700) */}
                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(srv.whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs sm:text-sm font-bold text-white bg-red-700 hover:bg-red-800 rounded-xl transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-white" />
                    <span>Solicitar esse serviço</span>
                    <ArrowRight className="w-4 h-4 opacity-90 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Caixa de Ajuda Rápida: Para quem não sabe exatamente o que precisa */}
        <div className="mt-12 sm:mt-16 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-700 flex items-center justify-center shrink-0 hidden sm:flex border border-red-200/60">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900">
                Não sabe exatamente qual é o serviço ideal para o seu caso?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Converse com um de nossos contadores especialistas no WhatsApp. Avaliamos a sua situação sem compromisso!
              </p>
            </div>
          </div>

          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-red-700 hover:bg-red-800 rounded-xl shadow-xs hover:shadow-md transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Falar com Contador no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
