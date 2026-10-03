import { useState } from 'react';
import { Phone, Menu, X, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/accountingData';

interface NavbarProps {
  onOpenDiagnostic: () => void;
  currentPage?: 'home' | 'about';
  onNavigate?: (page: 'home' | 'about') => void;
}

export function Navbar({ onOpenDiagnostic, currentPage = 'home', onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href === '#sobre') {
      if (onNavigate) onNavigate('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentPage === 'about' && onNavigate) {
      onNavigate('home');
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const navLinks = [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Notícias Fiscais', href: '#blog' },
    { label: 'Nosso Escritório', href: '#escritorio' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Sobre Nós', href: '#sobre', isPage: true },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo e Nome da Empresa */}
        <button 
          type="button"
          onClick={() => {
            if (onNavigate) onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 group whitespace-nowrap text-left cursor-pointer"
        >
          <img
            src={COMPANY_INFO.logoUrl}
            alt="Logotipo Real Assessoria Contábil"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = COMPANY_INFO.logoRemoteUrl;
            }}
            className="h-11 sm:h-14 lg:h-15 w-auto object-contain transition-transform group-hover:scale-105 drop-shadow-xs"
          />
          <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 group-hover:text-red-700 transition-colors">
            Real Assessoria Contábil
          </span>
        </button>

        {/* Links Centrais de Navegação */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                if (link.isPage || currentPage === 'about') {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }
              }}
              className={`transition-colors py-1 hover:border-b-2 hover:border-red-700 hover:-mb-[2px] ${
                link.isPage && currentPage === 'about'
                  ? 'text-red-700 font-bold border-b-2 border-red-700 -mb-[2px]'
                  : 'hover:text-red-700'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Ações à Direita: Telefone + Botão Falar com Contador */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-red-700" />
            <span>(14) 99772-7466</span>
          </a>

          <button
            onClick={onOpenDiagnostic}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 active:bg-red-900 rounded-lg transition-colors shadow-xs whitespace-nowrap"
          >
            <span>Falar com Contador</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Botão Menu Mobile */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onOpenDiagnostic}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 rounded-lg whitespace-nowrap"
          >
            Contato
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-slate-900 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-5 space-y-3">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  if (link.isPage || currentPage === 'about') {
                    e.preventDefault();
                  }
                  handleLinkClick(link.href);
                }}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  link.isPage && currentPage === 'about'
                    ? 'text-red-700 font-bold bg-red-50'
                    : 'text-slate-700 hover:text-red-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold text-slate-800 border border-slate-300 rounded-lg"
            >
              <Phone className="w-3.5 h-3.5 text-red-700" />
              <span>WhatsApp: (14) 99772-7466</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDiagnostic();
              }}
              className="w-full py-2.5 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 rounded-lg shadow-xs"
            >
              Solicitar Diagnóstico Fiscal
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
