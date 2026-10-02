import { useState } from 'react';
import { Phone, Menu, X, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/accountingData';

interface NavbarProps {
  onOpenDiagnostic: () => void;
}

export function Navbar({ onOpenDiagnostic }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Blog & Notícias', href: '#blog' },
    { label: 'Nosso Escritório', href: '#escritorio' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo e Nome da Empresa */}
        <a 
          href="#" 
          className="flex items-center gap-3 group whitespace-nowrap"
        >
          <img
            src={COMPANY_INFO.logoUrl}
            alt="Logotipo Real Assessoria Contábil"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = COMPANY_INFO.logoRemoteUrl;
            }}
            className="h-11 sm:h-14 lg:h-15 w-auto object-contain transition-transform group-hover:scale-105 drop-shadow-xs"
          />
          <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 group-hover:text-rose-600 transition-colors">
            Real Assessoria Contábil
          </span>
        </a>

        {/* Links Centrais de Navegação */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-rose-600 transition-colors py-1 hover:border-b-2 hover:border-rose-500 hover:-mb-[2px]"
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
            <Phone className="w-3.5 h-3.5 text-rose-500" />
            <span>(14) 99772-7466</span>
          </a>

          <button
            onClick={onOpenDiagnostic}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 active:bg-rose-800 rounded-lg transition-colors shadow-xs whitespace-nowrap"
          >
            <span>Falar com Contador</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Botão Menu Mobile */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onOpenDiagnostic}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-rose-600 rounded-lg whitespace-nowrap"
          >
            Contato
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-slate-900 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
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
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-rose-600 hover:bg-slate-50 rounded-md"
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
              <Phone className="w-3.5 h-3.5 text-rose-500" />
              <span>WhatsApp: (14) 99772-7466</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDiagnostic();
              }}
              className="w-full py-2.5 text-xs font-semibold text-white bg-rose-600 rounded-lg shadow-xs"
            >
              Solicitar Diagnóstico Fiscal
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
