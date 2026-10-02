import { useState, useEffect } from 'react';
import calcAccountingImg from '../assets/images/calc_accounting_1790961271754.jpg';

interface HeroProps {
  onOpenDiagnostic: () => void;
}

export function Hero({ onOpenDiagnostic }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'abertura',
      title: 'Abertura de Empresa Descomplicada',
      descriptionHtml: (
        <>
          Comece o seu negócio com o pé direito. Cuidamos de todo o processo de registro de CNPJ com{' '}
          <strong className="text-red-700 font-bold">honorários 100% bonificados</strong> no plano anual e
          enquadramento tributário planejado para acelerar seu lucro.
        </>
      ),
      buttonText: '+ detalhes',
      imageSrc: calcAccountingImg,
    },
    {
      id: 'planejamento',
      title: 'Planejamento Tributário Estratégico',
      descriptionHtml: (
        <>
          Sua empresa não precisa pagar mais impostos do que o necessário. Analisamos detalhadamente sua operação
          para <strong className="text-red-700 font-bold">reduzir legalmente sua carga fiscal</strong> e proteger
          o fluxo de caixa contra autuações.
        </>
      ),
      buttonText: '+ detalhes',
      imageSrc: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=80',
    },
    {
      id: 'recuperacao',
      title: 'Recuperação de Créditos Fiscais',
      descriptionHtml: (
        <>
          Varredura completa dos últimos 5 anos de notas fiscais para{' '}
          <strong className="text-red-700 font-bold">resgatar valores pagos a mais</strong> em itens monofásicos
          e ICMS-ST, injetando dinheiro novo diretamente no seu caixa.
        </>
      ),
      buttonText: '+ detalhes',
      imageSrc: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80',
    },
    {
      id: 'consultoria',
      title: 'Contabilidade Consultiva & Proximidade',
      descriptionHtml: (
        <>
          Esqueça o atendimento impessoal de robôs. Na Real Assessoria você conta com{' '}
          <strong className="text-red-700 font-bold">contadores especialistas ao seu lado</strong> pelo WhatsApp
          e presencialmente na nossa sede no Calçadão da Batista, em Bauru.
        </>
      ),
      buttonText: '+ detalhes',
      imageSrc: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80',
    }
  ];

  // Transição 100% automática a cada 5 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const activeSlide = slides[currentSlide];

  return (
    <section 
      className="relative w-full overflow-hidden bg-white select-none border-b border-slate-200"
      aria-label="Destaques Principais Real Assessoria Contábil"
    >
      {/* Banner Principal ocupando a tela inteira (100vh menos a altura da Navbar) */}
      <div className="relative min-h-[calc(100vh-5rem)] min-h-[calc(100dvh-5rem)] flex items-center bg-white">
        
        {/* Camada das Fotos Corporativas posicionadas à direita */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out pointer-events-none ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Foto Corporativa delimitada à metade direita da tela */}
            <div className="absolute inset-y-0 right-0 w-full sm:w-7/12 lg:w-1/2">
              <img
                src={slide.imageSrc}
                alt={slide.title}
                className="w-full h-full object-cover object-center lg:object-top"
              />
              
              {/* Fade suave que conecta a foto ao fundo 100% branco do texto */}
              <div className="absolute inset-y-0 left-0 w-32 sm:w-56 bg-gradient-to-r from-white via-white/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
            </div>

            {/* Proteção para telas mobile para que o texto nunca concorra com a foto */}
            <div className="sm:hidden absolute inset-0 bg-white/88" />
          </div>
        ))}

        {/* Conteúdo Textual em Área Branca 100% Nítida e Confortável */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-16 lg:py-24">
          <div className="max-w-xl lg:max-w-2xl">
            
            {/* Título Principal com contraste absoluto (Slate-900) */}
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.12]">
              {activeSlide.title}
            </h1>

            {/* Texto Descritivo Autoral com contraste perfeito (Slate-600) */}
            <p className="text-base sm:text-lg lg:text-[19px] text-slate-700 leading-relaxed mb-10 max-w-xl font-normal">
              {activeSlide.descriptionHtml}
            </p>

            {/* Botão + detalhes nas cores oficiais do site */}
            <div>
              <button
                type="button"
                onClick={onOpenDiagnostic}
                className="inline-flex items-center justify-center px-7 py-3 text-sm sm:text-base font-semibold text-slate-800 hover:text-white bg-white hover:bg-red-700 border border-slate-300 hover:border-red-700 rounded-md shadow-2xs hover:shadow-sm transition-all duration-200 cursor-pointer"
              >
                <span>{activeSlide.buttonText}</span>
              </button>
            </div>

          </div>
        </div>

        {/* Indicadores de Paginação / Dots Inferiores */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {slides.map((s, index) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Ir para slide ${index + 1}`}
              className={`transition-all rounded-full cursor-pointer ${
                index === currentSlide
                  ? 'w-3.5 h-3.5 bg-red-700 scale-110 shadow-xs'
                  : 'w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
