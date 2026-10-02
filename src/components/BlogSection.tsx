import { useState, useRef } from 'react';
import { BLOG_POSTS, BlogPost, COMPANY_INFO } from '../data/accountingData';
import { 
  ArrowRight, 
  BookOpen, 
  Clock, 
  Calendar, 
  X, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  MessageCircle
} from 'lucide-react';

export function BlogSection() {
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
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
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-100 text-red-800 border border-red-200 mb-3">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Notícias & Inteligência Tributária</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Blog & Notícias Fiscais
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
                {/* Metadados: Categoria e Data */}
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-3.5">
                  <span className="font-bold text-red-800 bg-red-50 px-2.5 py-0.5 rounded-full border border-red-100">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Título da Notícia */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-3 group-hover:text-red-700 transition-colors leading-snug">
                  {post.title}
                </h3>

                {/* Resumo da Notícia */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              {/* Rodapé do Card com Data e Botão de Leitura */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  <span>{post.date}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setActiveArticle(post)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-red-700 hover:text-red-800 transition-colors cursor-pointer group/btn"
                >
                  <span>Ler artigo</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Barra de Atualização Informativa */}
        <div className="mt-8 flex items-center justify-between text-xs text-slate-500 bg-white border border-slate-200 rounded-xl px-4 py-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-red-700" />
            <span>Total de <strong>{BLOG_POSTS.length} matérias</strong> atualizadas pela nossa equipe técnica</span>
          </div>
          <span className="text-slate-400 hidden sm:inline">Use as setas no topo para navegar</span>
        </div>

      </div>

      {/* Modal Completo de Leitura do Artigo */}
      {activeArticle && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200">
            
            {/* Topo do Modal */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <div className="flex items-center gap-2.5 text-xs">
                <span className="font-bold text-red-800 bg-red-50 px-2.5 py-0.5 rounded-full border border-red-100">
                  {activeArticle.category}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500">{activeArticle.date}</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500">{activeArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Fechar artigo"
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Título Principal */}
            <h3 id="article-modal-title" className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight mb-5">
              {activeArticle.title}
            </h3>

            {/* Destaques Práticos */}
            <div className="bg-red-50/60 rounded-xl p-4 sm:p-5 border border-red-100 mb-6">
              <div className="text-xs font-bold text-red-900 uppercase tracking-wider mb-2.5">
                Pontos de Atenção Prática para sua Empresa:
              </div>
              <ul className="space-y-2">
                {activeArticle.keyTakeaways.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Conteúdo do Artigo */}
            <div className="space-y-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed mb-8">
              {activeArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Chamada Final do Modal para o WhatsApp */}
            <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 text-center sm:text-left">
                Dúvidas sobre o impacto desta notícia no seu CNPJ?
              </div>
              <a
                href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent('Olá! Li o artigo "' + activeArticle.title + '" no site e gostaria de entender o impacto para a minha empresa.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-red-700 hover:bg-red-800 rounded-xl transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
