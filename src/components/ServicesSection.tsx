import { 
  Building2, 
  Calculator, 
  Receipt, 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  MessageCircle 
} from 'lucide-react';
import { COMPANY_INFO } from '../data/accountingData';

interface ServicesSectionProps {
  onSelectServiceForProposal?: (serviceName: string) => void;
}

export function ServicesSection({ onSelectServiceForProposal }: ServicesSectionProps) {
  const services = [
    {
      id: 'abertura',
      number: '01',
      title: 'Abertura & Migração de CNPJ',
      icon: Building2,
      description: 'Abra sua empresa com honorários 100% bonificados no plano anual ou transfira sua contabilidade para a Real Assessoria sem dores de cabeça e sem custo de transição.',
      actionText: 'Abrir ou migrar empresa',
      whatsappMessage: 'Olá! Gostaria de abrir uma empresa ou migrar minha contabilidade para a Real Assessoria.'
    },
    {
      id: 'planejamento',
      number: '02',
      title: 'Planejamento Tributário',
      icon: Calculator,
      description: 'Estudo comparativo entre Simples Nacional, Lucro Presumido e Lucro Real para enquadrar sua atividade no menor imposto legal e evitar autuações fiscais.',
      actionText: 'Reduzir impostos',
      whatsappMessage: 'Olá! Gostaria de uma avaliação tributária para reduzir os impostos da minha empresa.'
    },
    {
      id: 'consultoria',
      number: '03',
      title: 'Contabilidade Consultiva & DRE',
      icon: TrendingUp,
      description: 'Demonstrativos claros de faturamento e lucro real, relatórios gerenciais fáceis de entender e reuniões periódicas para orientar suas decisões de negócio.',
      actionText: 'Conhecer a consultoria',
      whatsappMessage: 'Olá! Gostaria de saber mais sobre a contabilidade consultiva e relatórios gerenciais.'
    },
    {
      id: 'rh',
      number: '04',
      title: 'Folha de Pagamento & RH',
      icon: Users,
      description: 'Gestão completa das rotinas trabalhistas: folha mensal, admissões, férias, rescisões e cumprimento rigoroso de todas as obrigações do eSocial.',
      actionText: 'Gerenciar funcionários',
      whatsappMessage: 'Olá! Preciso de assessoria para gestão da folha de pagamento e departamento pessoal.'
    },
    {
      id: 'recuperacao',
      number: '05',
      title: 'Recuperação de Tributos',
      icon: Receipt,
      description: 'Auditoria eletrônica gratuita dos últimos 5 anos de notas fiscais para resgatar valores pagos a mais em produtos monofásicos e ICMS-ST. Você só paga no êxito.',
      actionText: 'Auditar notas fiscais',
      whatsappMessage: 'Olá! Gostaria de fazer uma auditoria gratuita para recuperar impostos dos últimos 5 anos.'
    },
    {
      id: 'regularizacao',
      number: '06',
      title: 'Regularização de CNPJ & CNDs',
      icon: ShieldCheck,
      description: 'Varredura profunda de pendências fiscais na Receita Federal e órgãos municipais, negociação de parcelamentos e emissão ágil de Certidões Negativas.',
      actionText: 'Regularizar pendências',
      whatsappMessage: 'Olá! Preciso regularizar débitos fiscais do meu CNPJ e emitir Certidões Negativas.'
    }
  ];

  return (
    <section id="servicos" className="py-20 lg:py-28 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho Elegante, Elaborado e Direto */}
        <div className="max-w-3xl mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Serviços
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Da abertura do CNPJ à gestão fiscal e folha de pagamento: cuidamos de toda a burocracia com suporte próximo e ágil para você focar no crescimento do seu negócio.
          </p>
        </div>

        {/* Grade 3x2: Visual Limpo, Sem Poluição Visual */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <a
                key={srv.id}
                href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(srv.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-slate-50/60 hover:bg-white rounded-2xl p-8 border border-slate-200/80 hover:border-red-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Topo do Card: Ícone Minimalista e Número Editorial */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 group-hover:border-red-200 group-hover:bg-red-50 text-slate-700 group-hover:text-red-700 flex items-center justify-center transition-all duration-300 shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-semibold text-slate-300 group-hover:text-red-700 transition-colors">
                      {srv.number}
                    </span>
                  </div>

                  {/* Título do Serviço */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-red-700 transition-colors">
                    {srv.title}
                  </h3>

                  {/* Descrição Fluida e Objetiva */}
                  <p className="text-sm text-slate-600 leading-relaxed font-normal mb-8">
                    {srv.description}
                  </p>
                </div>

                {/* Link de Ação Elegante com Seta */}
                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-sm font-semibold text-slate-900 group-hover:text-red-700 transition-colors">
                  <span>{srv.actionText}</span>
                  <div className="w-8 h-8 rounded-full bg-white border border-slate-200 group-hover:border-red-200 group-hover:bg-red-50 flex items-center justify-center transition-all duration-300">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Chamada Simples, Leve e Direta */}
        <div className="mt-14 pt-8 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-base font-semibold text-slate-900">
              Não tem certeza de qual serviço sua empresa precisa agora?
            </p>
            <p className="text-sm text-slate-500">
              Converse com a nossa equipe e receba uma orientação sem compromisso.
            </p>
          </div>

          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold text-sm transition-all shadow-xs shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
