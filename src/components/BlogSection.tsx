import { useRef, useState } from 'react';
import { BLOG_POSTS } from '../data/accountingData';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';

export function BlogSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Função para checar os limites de scroll e atualizar estado dos botões
  const checkScrollLimits = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  // Navegar horizontalmente através das setas no canto
  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      // Rola a largura aproximada de 1 card com gap (cerca de 380px)
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
      setTimeout(checkScrollLimits, 350);
    }
  };

  return (
    <section id="blog" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho com as Setas de Navegação no Canto */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Notícias Fiscais
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Orientações práticas para antecipar mudanças na legislação, proteger seu caixa e evitar multas da Receita Federal.
            </p>
          </div>

          {/* Setas de Navegação no Canto Superior Direito */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <span className="text-xs text-slate-500 font-medium hidden md:inline-block mr-2">
              Deslize para ver mais notícias
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                disabled={!canScrollLeft}
                aria-label="Notícia anterior"
                className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
                  canScrollLeft
                    ? 'bg-white border-slate-300 text-slate-800 hover:bg-red-700 hover:text-white hover:border-red-700 shadow-2xs hover:shadow-xs'
                    : 'bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => handleScroll('right')}
                disabled={!canScrollRight}
                aria-label="Próxima notícia"
                className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
                  canScrollRight
                    ? 'bg-red-700 border-red-700 text-white hover:bg-red-800 shadow-xs hover:shadow-md'
                    : 'bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carrossel Horizontal de Notícias com Suporte a Scroll e Setas */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScrollLimits}
          className="flex gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-red-200 transition-all group shrink-0 w-[85vw] sm:w-[360px] lg:w-[380px] snap-start"
            >
              <div>
                {/* Título da Notícia */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-3 group-hover:text-red-700 transition-colors leading-snug">
                  {post.title}
                </h3>

                {/* Resumo da Notícia */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                {/* Fonte Oficial Fornecida */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-6 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
                  <span className="text-slate-400 font-medium">Fonte:</span>
                  <span className="font-semibold text-slate-700 truncate">{post.sourceName}</span>
                </div>
              </div>

              {/* Rodapé do Card com Data e Botão Direto para a Fonte */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  <span>{post.date}</span>
                </span>

                <a
                  href={post.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-red-700 hover:text-red-800 transition-colors group/btn"
                >
                  <span>Ler artigo</span>
                  <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
