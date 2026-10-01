import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/accountingData';

interface HeroProps {
  onOpenDiagnostic: () => void;
}

export function Hero({ onOpenDiagnostic }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Value Proposition & High-Conversion CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Main Headline - Balanced & Impactful */}
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-slate-900 leading-[1.12] tracking-tight mb-6 max-w-2xl text-balance">
              Contabilidade inteligente para sua empresa <span className="text-rose-500">lucrar mais</span> e pagar menos impostos.
            </h1>

            {/* Sub-headline with concrete deliverables */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
              Não somos apenas emissores de guias. Na <strong>Real Assessoria Contábil</strong>, combinamos auditoria tributária preventiva, contabilidade consultiva e inteligência de dados para blindar seu negócio e acelerar seu fluxo de caixa.
            </p>

            {/* Direct Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
              <button
                onClick={onOpenDiagnostic}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-rose-500 hover:bg-rose-600 active:bg-rose-700 rounded-lg shadow-sm transition-all whitespace-nowrap group"
              >
                <span>Solicitar Diagnóstico Fiscal Gratuito</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Conhecer Nossos Serviços</span>
              </a>
            </div>

            {/* Key Value Commitments - Zero-pill discipline */}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Abertura 100% bonificada</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Blindagem contra autuações</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Atendimento direto via WhatsApp</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Asset (High-Fidelity Focal Carrier) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-100 aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10]">
              <img
                src="https://i.postimg.cc/BvgCZ11g/Chat-GPT-Image-30-de-set-de-2026-16-59-00.png"
                alt="Real Assessoria Contábil"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
