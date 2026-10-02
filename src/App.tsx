import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BlogSection } from './components/BlogSection';
import { LocationSection } from './components/LocationSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CheckCircle, X, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from './data/accountingData';

export default function App() {
  const [isDiagnosticModalOpen, setIsDiagnosticModalOpen] = useState(false);

  const handleOpenDiagnostic = () => {
    setIsDiagnosticModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-rose-500 selection:text-white">
      {/* 3-Zone Navigation Header */}
      <Navbar onOpenDiagnostic={handleOpenDiagnostic} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOpenDiagnostic={handleOpenDiagnostic} />

        {/* Cardápio de Serviços */}
        <ServicesSection />

        {/* Blog & Notícias Fiscais */}
        <BlogSection />

        {/* Sede Física & Atendimento Presencial */}
        <LocationSection />

        {/* FAQ (Perguntas Frequentes) */}
        <FaqSection />
      </main>

      {/* Discrete Floating WhatsApp Quick Action */}
      <WhatsAppButton />

      {/* Quiet Minimalist Footer */}
      <Footer />

      {/* Quick Diagnostic Modal */}
      {isDiagnosticModalOpen && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-labelledby="diagnostic-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="Real Assessoria Contábil"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = COMPANY_INFO.logoRemoteUrl;
                  }}
                  className="h-11 w-auto object-contain rounded"
                />
                <h3 id="diagnostic-modal-title" className="text-base sm:text-lg font-bold text-slate-900">
                  Diagnóstico Fiscal & Contábil
                </h3>
              </div>
              <button
                onClick={() => setIsDiagnosticModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
              Descubra oportunidades imediatas de economia fiscal e tire dúvidas com nossos contadores consultores.
            </p>

            <div className="space-y-3 mb-6 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Análise prévia sem custo ou compromisso</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Atendimento presencial na Rua Batista de Carvalho 12-72</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Canal direto no WhatsApp: (14) 99772-7466</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 rounded-lg shadow-sm transition-colors"
              >
                <span>Falar no WhatsApp Agora</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsDiagnosticModalOpen(false)}
                className="w-full py-2.5 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
