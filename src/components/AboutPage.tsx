import { ArrowLeft, Image as ImageIcon, FileText } from 'lucide-react';

interface AboutPageProps {
  onBackToHome: () => void;
  onOpenDiagnostic?: () => void;
}

export function AboutPage({ onBackToHome }: AboutPageProps) {
  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Botão de retorno ao Início */}
        <div className="mb-6 sm:mb-8">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-red-700 bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para o Início</span>
          </button>
        </div>

        {/* Container Principal: Texto e Imagem */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden p-6 sm:p-10 lg:p-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Coluna 1: Espaço para o Texto */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              
              <div className="text-xs font-bold text-red-700 uppercase tracking-wider mb-2">
                Institucional
              </div>
              
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
                Sobre Nós
              </h1>

              {/* Área reservada para o texto */}
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 sm:p-8 bg-slate-50/70 text-slate-500 flex items-center justify-center min-h-[140px]">
                <div className="flex items-center gap-2.5 text-slate-400">
                  <FileText className="w-5 h-5 text-red-700/60" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Espaço reservado para o texto
                  </span>
                </div>
              </div>

            </div>

            {/* Coluna 2: Espaço para a Imagem */}
            <div className="lg:col-span-6">
              
              <div className="w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/80 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-red-700 mb-3">
                  <ImageIcon className="w-7 h-7 text-red-700/70" />
                </div>
                <span className="text-sm font-semibold text-slate-600 mb-1">
                  Espaço reservado para a imagem
                </span>
                <span className="text-xs text-slate-400 max-w-xs">
                  (Foto do escritório, fachada, equipe ou imagem institucional)
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
