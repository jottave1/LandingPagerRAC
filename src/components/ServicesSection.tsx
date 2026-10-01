import { useState } from 'react';
import { 
  SERVICES_DATA, 
  ServiceItem, 
  COMPANY_INFO 
} from '../data/accountingData';
import { 
  Briefcase, 
  CheckCircle, 
  ArrowRight, 
  PieChart, 
  Users, 
  Building, 
  ShieldAlert, 
  TrendingUp,
  X 
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForProposal?: (serviceName: string) => void;
}

export function ServicesSection({ onSelectServiceForProposal }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('todos');

  const categories = [
    { key: 'todos', label: 'Todos os Serviços' },
    { key: 'fiscal', label: 'Fiscal & Tributário' },
    { key: 'legalizacao', label: 'Abertura & Regularização' },
    { key: 'rh', label: 'Departamento Pessoal' },
  ];

  const filteredServices = SERVICES_DATA.filter((srv) => {
    if (activeCategory === 'todos') return true;
    if (activeCategory === 'fiscal') return srv.id === 'gestao-tributaria' || srv.id === 'contabilidade-consultiva' || srv.id === 'recuperacao-tributaria';
    if (activeCategory === 'legalizacao') return srv.id === 'abertura-migracao' || srv.id === 'regularizacao-certidoes';
    if (activeCategory === 'rh') return srv.id === 'departamento-pessoal';
    return true;
  });

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'abertura-migracao':
        return <Building className="w-5 h-5 text-rose-500" />;
      case 'gestao-tributaria':
        return <PieChart className="w-5 h-5 text-rose-500" />;
      case 'recuperacao-tributaria':
        return <TrendingUp className="w-5 h-5 text-rose-500" />;
      case 'departamento-pessoal':
        return <Users className="w-5 h-5 text-rose-500" />;
      case 'contabilidade-consultiva':
        return <Briefcase className="w-5 h-5 text-rose-500" />;
      case 'regularizacao-certidoes':
        return <ShieldAlert className="w-5 h-5 text-rose-500" />;
      default:
        return <Briefcase className="w-5 h-5 text-rose-500" />;
    }
  };

  return (
    <section id="servicos" className="py-16 lg:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold text-rose-600 uppercase tracking-wider mb-2">
            Cardápio Completo de Soluções
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Serviços contábeis sob medida para cada estágio do seu negócio
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Elimine gargalos operacionais e proteja o patrimônio dos sócios com uma equipe técnica sênior cuidando de cada detalhe.
          </p>

          {/* Category Tabs (Segmented control buttons) */}
          <div className="flex flex-wrap items-center gap-1.5 mt-8 p-1.5 bg-slate-100/80 rounded-xl max-w-fit">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                  activeCategory === cat.key
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((srv) => (
            <div
              key={srv.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-slate-300 hover:shadow-md transition-all group"
            >
              <div>
                {/* Header with Icon and Highlight */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center">
                    {getServiceIcon(srv.id)}
                  </div>
                  {srv.highlight && (
                    <span className="text-[11px] font-semibold text-rose-600 bg-rose-50/80 px-2 py-0.5 rounded border border-rose-100">
                      {srv.highlight}
                    </span>
                  )}
                </div>

                {/* Unboxed category metadata */}
                <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">
                  {srv.category}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-rose-600 transition-colors">
                  {srv.title}
                </h3>

                {/* Subtitle */}
                <p className="text-xs text-slate-600 leading-relaxed mb-5">
                  {srv.subtitle}
                </p>

                {/* Key Deliverables */}
                <div className="space-y-2 pt-4 border-t border-slate-100 mb-6">
                  {srv.deliverables.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(srv)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors underline-offset-4 hover:underline"
                >
                  Ver detalhes
                </button>

                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent('Olá! Gostaria de saber mais e contratar o serviço de: ' + srv.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:text-white bg-rose-50 hover:bg-rose-500 rounded-lg transition-all"
                >
                  <span>Contratar</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Service Details Modal Drawer */}
      {selectedService && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center">
                  {getServiceIcon(selectedService.id)}
                </div>
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">{selectedService.category}</div>
                  <h3 id="service-modal-title" className="text-xl font-bold text-slate-900">{selectedService.title}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {selectedService.description}
            </p>

            <div className="mb-6">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                O que está incluso no escopo:
              </h4>
              <ul className="space-y-2.5">
                {selectedService.deliverables.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-600">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 mb-6 text-xs text-slate-600">
              <strong className="text-slate-900">Perfil ideal:</strong> {selectedService.idealFor}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
              <a
                href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent('Olá! Gostaria de solicitar uma proposta para o serviço: ' + selectedService.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 rounded-lg text-center transition-colors flex items-center justify-center gap-2"
              >
                <span>Solicitar Proposta para este Serviço</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent('Olá! Gostaria de saber mais detalhes e valores sobre: ' + selectedService.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-300 rounded-lg text-center hover:bg-slate-50 transition-colors"
              >
                Tirar Dúvida no WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
