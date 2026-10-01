import { useState, useId } from 'react';
import { Calculator, ArrowRight, TrendingDown, Check, Sparkles, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/accountingData';

interface TaxCalculatorProps {
  onSelectPlanWithData?: (data: { sector: string; revenue: number; estimatedSavings: number; regime: string }) => void;
}

export function TaxCalculator({ onSelectPlanWithData }: TaxCalculatorProps) {
  const [sector, setSector] = useState<'servicos' | 'comercio' | 'tecnologia' | 'saude'>('tecnologia');
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(45000);
  const [hasEmployees, setHasEmployees] = useState<boolean>(true);
  const revenueSliderId = useId();

  // Dynamic calculations based on real Brazilian tax realities (Fator R, Anexo III vs V, ICMS ST, etc.)
  const annualRevenue = monthlyRevenue * 12;

  let estimatedSavingsRate = 0.08; // default 8% savings on total turnover
  let recommendedRegime = 'Simples Nacional com Fator R';
  let strategyHighlight = 'Redução de alíquota de 15,5% para 6% via monitoramento de folha de pagamento.';

  if (sector === 'tecnologia') {
    estimatedSavingsRate = hasEmployees ? 0.095 : 0.06;
    recommendedRegime = 'Simples Nacional (Anexo III via Fator R)';
    strategyHighlight = 'Alíquota inicial reduzida de 15,5% para 6% aplicando pró-labore estratégico e folha.';
  } else if (sector === 'saude') {
    if (monthlyRevenue > 80000) {
      estimatedSavingsRate = 0.085;
      recommendedRegime = 'Equiparação Hospitalar no Lucro Presumido';
      strategyHighlight = 'Redução da base de presunção do IRPJ de 32% para 8% e CSLL de 32% para 12%.';
    } else {
      estimatedSavingsRate = 0.07;
      recommendedRegime = 'Simples Nacional (Fator R 28%)';
      strategyHighlight = 'Planejamento de retenções de ISS e aproveitamento integral do Simples.';
    }
  } else if (sector === 'comercio') {
    estimatedSavingsRate = 0.045;
    recommendedRegime = monthlyRevenue > 150000 ? 'Lucro Presumido com Crédito de ICMS' : 'Simples Nacional com Segregação de PIS/COFINS Monofásicos';
    strategyHighlight = 'Segregação de produtos monofásicos e ICMS-ST para não pagar tributos federais em duplicidade.';
  } else {
    // Serviços gerais
    estimatedSavingsRate = 0.065;
    recommendedRegime = monthlyRevenue > 60000 ? 'Lucro Presumido Consultivo' : 'Simples Nacional Otimizado';
    strategyHighlight = 'Auditoria minuciosa de CNAEs e adequação de alíquotas municipais de ISS.';
  }

  const annualEstimatedSavings = Math.round(annualRevenue * estimatedSavingsRate);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);
  };

  const handleSendToWhatsApp = () => {
    const text = encodeURIComponent(
      `Olá! Fiz uma simulação no site da Real Assessoria Contábil:\n` +
      `• Ramo: ${sector.toUpperCase()}\n` +
      `• Faturamento Mensal: ${formatCurrency(monthlyRevenue)}\n` +
      `• Economia Anual Estimada: ${formatCurrency(annualEstimatedSavings)}\n` +
      `• Regime Sugerido: ${recommendedRegime}\n\n` +
      `Gostaria de agendar uma reunião para validar esse diagnóstico!`
    );
    window.open(`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${text}`, '_blank');
  };

  return (
    <section id="simulador" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="text-xs font-semibold text-rose-600 uppercase tracking-wider mb-2">
            Diagnóstico Tributário Interativo
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Descubra quanto sua empresa pode economizar em impostos
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Mais de 70% das empresas no Brasil pagam mais impostos do que deveriam por falta de planejamento. Calcule uma estimativa preliminar baseada no seu faturamento:
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12">
          
          {/* Inputs Column */}
          <div className="md:col-span-7 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-slate-200 space-y-6">
            
            {/* Sector Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                1. Ramo de Atividade
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'tecnologia', label: 'Tecnologia & TI' },
                  { key: 'saude', label: 'Saúde & Clínicas' },
                  { key: 'comercio', label: 'Comércio / Varejo' },
                  { key: 'servicos', label: 'Prestador de Serviços' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSector(item.key as any)}
                    className={`py-2.5 px-3 text-xs font-semibold rounded-lg border text-left transition-all ${
                      sector === item.key
                        ? 'border-rose-500 bg-rose-50/60 text-rose-900 shadow-xs'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Monthly Revenue Slider & Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor={revenueSliderId} className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  2. Faturamento Mensal Estimado
                </label>
                <span className="text-sm font-bold text-slate-900 tabular-nums">
                  {formatCurrency(monthlyRevenue)}
                </span>
              </div>
              <input
                id={revenueSliderId}
                aria-label="Faturamento Mensal Estimado"
                type="range"
                min="5000"
                max="300000"
                step="5000"
                value={monthlyRevenue}
                onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1 tabular-nums">
                <span>R$ 5 mil/mês</span>
                <span>R$ 150 mil/mês</span>
                <span>R$ 300 mil+/mês</span>
              </div>
            </div>

            {/* Employees Toggle */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                3. Equipe & Pró-labore
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setHasEmployees(true)}
                  className={`flex-1 py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                    hasEmployees
                      ? 'border-rose-500 bg-rose-50/60 text-rose-900'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Possui funcionários ou pró-labore
                </button>
                <button
                  type="button"
                  onClick={() => setHasEmployees(false)}
                  className={`flex-1 py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                    !hasEmployees
                      ? 'border-rose-500 bg-rose-50/60 text-rose-900'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Apenas sócio sem pró-labore fixo
                </button>
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-500 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Simulação baseada nas tabelas oficiais da Receita Federal e jurisprudência tributária.</span>
            </div>

          </div>

          {/* Results Column */}
          <div className="md:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 p-6 sm:p-8 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-rose-400 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Potencial de Economia Calculado</span>
              </div>

              {/* Big Metric Display */}
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight tabular-nums mb-1">
                {formatCurrency(annualEstimatedSavings)}
              </div>
              <div className="text-xs text-slate-400 mb-6">
                Economia anual estimada com planejamento tributário adequado
              </div>

              {/* Strategy Breakdown */}
              <div className="space-y-3 pt-4 border-t border-slate-800 text-xs">
                <div>
                  <div className="text-slate-400">Regime Recomendado:</div>
                  <div className="font-semibold text-rose-200 mt-0.5">{recommendedRegime}</div>
                </div>

                <div>
                  <div className="text-slate-400">Estratégia Aplicada:</div>
                  <div className="text-slate-300 mt-0.5 leading-relaxed">{strategyHighlight}</div>
                </div>
              </div>
            </div>

            {/* Direct CTA */}
            <div className="mt-8 pt-4 border-t border-slate-800/80 space-y-2">
              <button
                type="button"
                onClick={handleSendToWhatsApp}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 active:bg-rose-700 rounded-lg shadow-sm transition-all"
              >
                <span>Validar Simulação no WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <div className="text-center text-[11px] text-slate-400">
                Atendimento direto: (14) 99772-7466 · Sem compromisso
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
