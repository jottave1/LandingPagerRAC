import { COMPANY_INFO } from '../data/accountingData';
import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Brand & Slogan Column */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="inline-flex items-center gap-3 group">
              <img
                src={COMPANY_INFO.logoUrl}
                alt="Logotipo Real Assessoria Contábil"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = COMPANY_INFO.logoRemoteUrl;
                }}
                className="h-12 sm:h-14 w-auto object-contain bg-white p-1 rounded-md shadow-xs"
              />
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-rose-400 transition-colors">
                Real Assessoria Contábil
              </span>
            </a>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Assessoria contábil moderna, preventiva e estratégica. Ajudamos empresas a economizarem impostos legalmente, cumprirem todas as obrigações e manterem a saúde financeira em dia.
            </p>
            <div className="text-slate-400 text-xs">
              Registro Profissional: <span className="text-slate-300 font-semibold">{COMPANY_INFO.crc}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Navegação
            </div>
            <ul className="space-y-2">
              <li><a href="#servicos" className="hover:text-white transition-colors">Cardápio de Serviços</a></li>
              <li><a href="#blog" className="hover:text-white transition-colors">Blog & Notícias</a></li>
              <li><a href="#escritorio" className="hover:text-white transition-colors">Nosso Escritório (Bauru)</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Services Quicklist */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Soluções Fiscais
            </div>
            <ul className="space-y-2">
              <li><a href="#servicos" className="hover:text-white transition-colors">Abertura de Empresas</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Planejamento Tributário</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Contabilidade Consultiva</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Folha de Pagamento & eSocial</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Recuperação de Créditos</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Parcelamentos e CND</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Localização & Contato
            </div>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}, Centro · Bauru/SP</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-rose-500 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-slate-400 text-center sm:text-left">
            © {new Date().getFullYear()} Real Assessoria Contábil. Todos os direitos reservados.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
