import { useState } from 'react';
import { BLOG_POSTS, BlogPost, COMPANY_INFO } from '../data/accountingData';
import { ArrowRight, BookOpen, Clock, Calendar, X, Share2, CheckCircle2 } from 'lucide-react';

export function BlogSection() {
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-rose-600 uppercase tracking-wider mb-2">
              Conteúdo & Inteligência Tributária
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Blog & Notícias Fiscais
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Orientações práticas para você antecipar mudanças na legislação, proteger seu caixa e tomar decisões estratégicas com segurança.
            </p>
          </div>

          <div className="text-xs text-slate-500 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-rose-500" />
            <span>Atualizado semanalmente pela nossa equipe técnica</span>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all group"
            >
              <div>
                {/* Clean unboxed metadata with bullet separators (Zero-pill rule) */}
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-rose-600">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{post.date}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                {/* Article Title */}
                <h3 className="text-base font-bold text-slate-900 mb-3 group-hover:text-rose-600 transition-colors leading-snug">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              {/* Read More Trigger */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveArticle(post)}
                  className="w-full inline-flex items-center justify-between text-xs font-semibold text-rose-600 hover:text-rose-700 py-1 transition-colors"
                >
                  <span>Ler artigo completo</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-rose-600">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 id="article-modal-title" className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight mb-4">
              {activeArticle.title}
            </h3>

            {/* Key Takeaways Box */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 mb-6">
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
                Pontos de Atenção Prática:
              </div>
              <ul className="space-y-2">
                {activeArticle.keyTakeaways.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Content Paragraphs */}
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed mb-8">
              {activeArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Modal Bottom CTA */}
            <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 text-center sm:text-left">
                Dúvidas sobre como aplicar isso no seu CNPJ? Fale conosco.
              </div>
              <a
                href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent('Olá! Li o artigo "' + activeArticle.title + '" e gostaria de entender o impacto para a minha empresa.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 text-xs font-semibold text-white bg-rose-500 hover:bg-rose-600 rounded-lg transition-colors whitespace-nowrap shadow-xs"
              >
                Conversar com Especialista
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
