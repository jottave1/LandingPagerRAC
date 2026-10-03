import { COMPANY_INFO } from '../data/accountingData';
import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: 'home' | 'about') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (target: string, isPage?: boolean) => {
    if (isPage) {
      if (onNavigate) onNavigate(target as 'home' | 'about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (onNavigate) onNavigate('home');
    setTimeout(() => {
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Brand & Slogan Column */}
          <div className="lg:col-span-2 space-y-4">
            <button 
              type="button"
              onClick={() => handleLink('home', true)}
              className="inline-flex items-center gap-3 group text-left cursor-pointer"
            >
              <img
                src={COMPANY_INFO.logoUrl}
                alt="Logotipo Real Assessoria Contábil"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = COMPANY_INFO.logoRemoteUrl;
                }}
                className="h-12 sm:h-14 w-auto object-contain bg-white p-1 rounded-md shadow-xs"
              />
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-red-400 transition-colors">
                Real Assessoria Contábil
              </span>
            </button>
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
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('about', true)}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Sobre Nós
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('#servicos')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Cardápio de Serviços
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('#blog')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Notícias Fiscais
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('#escritorio')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Nosso Escritório (Bauru)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('#faq')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Canais Diretos
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.address}<br />
                  Calçadão de Bauru - SP
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <a 
                  href={COMPANY_INFO.whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <a 
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours & Map Link */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Atendimento
            </div>
            <p className="text-slate-400 leading-relaxed">
              {COMPANY_INFO.hours}
            </p>
            <div className="pt-2">
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-800"
              >
                <span>Ver rota no Google Maps</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-center sm:text-left">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. Todos os direitos reservados. CNPJ e registro contábil ativos.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors p-1"
            aria-label="Voltar ao topo da página"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
