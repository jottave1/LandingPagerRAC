import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BlogSection } from './components/BlogSection';
import { LocationSection } from './components/LocationSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AboutPage } from './components/AboutPage';
import { CheckCircle, X, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from './data/accountingData';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home');
  const [isDiagnosticModalOpen, setIsDiagnosticModalOpen] = useState(false);

  const handleOpenDiagnostic = () => {
    setIsDiagnosticModalOpen(true);
  };

  const handleNavigate = (page: 'home' | 'about') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-red-700 selection:text-white">
      {/* 3-Zone Navigation Header */}
      <Navbar 
        onOpenDiagnostic={handleOpenDiagnostic} 
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {currentPage === 'about' ? (
          <AboutPage 
            onBackToHome={() => handleNavigate('home')} 
            onOpenDiagnostic={handleOpenDiagnostic} 
          />
        ) : (
          <>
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
          </>
        )}
      </main>

      {/* Discrete Floating WhatsApp Quick Action */}
      <WhatsAppButton />

      {/* Quiet Minimalist Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Quick Diagnostic Modal */}
      {isDiagnosticModalOpen && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-labelledby="diagnostic-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsDiagnosticModalOpen(false)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
              aria-label="Fechar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full mb-3">
                <CheckCircle className="w-3.5 h-3.5" />
                Atendimento Rápido
              </span>
              <h3 id="diagnostic-modal-title" className="text-2xl font-bold text-slate-900 tracking-tight">
                Fale com a Real Assessoria
              </h3>
              <p className="text-slate-600 text-sm mt-1">
                Conecte-se diretamente com nossa equipe em Bauru para tirar dúvidas ou solicitar uma proposta sob medida.
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-4 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-2xl transition-colors group"
              >
                <div>
                  <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
                    Canal Principal
                  </div>
                  <div className="text-base font-bold text-slate-900">
                    Conversar via WhatsApp
                  </div>
                  <div className="text-xs text-slate-600">
                    Resposta ágil no número (14) 99772-7466
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-emerald-700 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl transition-colors group"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Ligação Direta
                  </div>
                  <div className="text-base font-bold text-slate-900">
                    Ligar para o Escritório
                  </div>
                  <div className="text-xs text-slate-600">
                    {COMPANY_INFO.phoneDisplay}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="text-center">
              <p className="text-xs text-slate-500">
                Endereço: {COMPANY_INFO.address} · Calçadão de Bauru/SP
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
