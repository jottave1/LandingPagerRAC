import { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Navigation, 
  Coffee, 
  ShieldCheck, 
  Copy, 
  Check, 
  ExternalLink,
  MessageCircle,
  Building2
} from 'lucide-react';
import { COMPANY_INFO } from '../data/accountingData';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const fullAddress = `${COMPANY_INFO.address}, Bauru - SP`;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const wazeUrl = `https://www.waze.com/ul?q=${encodeURIComponent(fullAddress)}`;

  return (
    <section id="escritorio" className="py-16 lg:py-24 bg-slate-50/70 border-b border-slate-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/60 text-xs font-bold text-rose-600 uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5 text-rose-500" />
            <span>Sede Física & Atendimento Presencial</span>
          </div>
          
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Venha tomar um café em nosso escritório no centro de Bauru
          </h2>
          
          <p className="text-base text-slate-600 leading-relaxed">
            Unimos a agilidade das ferramentas digitais com o calor e a segurança do atendimento presencial. Nossas portas estão abertas para receber você, entender sua rotina e planejar a redução dos seus tributos cara a cara.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Informações e Diferenciais da Sede (7 colunas) */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Card Principal de Endereço */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-xs border border-slate-200/80">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0 text-rose-500 shadow-xs">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">
                    Endereço Completo
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {COMPANY_INFO.address}
                  </h3>
                  <p className="text-sm text-slate-600">
                    Centro comercial de Bauru — SP • Ponto de fácil acesso próximo aos principais bancos e cartórios.
                  </p>
                </div>
              </div>

              {/* Botão Copiar Endereço */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Endereço copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>Copiar Endereço</span>
                    </>
                  )}
                </button>

                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                <a
                  href={wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Waze</span>
                </a>
              </div>
            </div>

            {/* Grid com Horários e Contato */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0 text-amber-600">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Horário de Atendimento
                  </div>
                  <div className="text-sm font-bold text-slate-900">
                    Segunda a Sexta
                  </div>
                  <div className="text-xs text-slate-600">
                    08:00 às 18:00 (sem fechar para almoço)
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 text-emerald-600">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Telefone & WhatsApp
                  </div>
                  <a 
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-slate-900 hover:text-rose-600 transition-colors block"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <div className="text-xs text-slate-600">
                    Canal direto com contadores
                  </div>
                </div>
              </div>

            </div>

            {/* Três Diferenciais do Atendimento Presencial */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Por que nossos clientes valorizam estar perto de nós?
              </div>

              <div className="space-y-3.5 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-rose-50 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                    <Coffee className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Sala Privativa para Reuniões Estratégicas:</strong>
                    Espaço confortável para planejar pró-labore, alterações de contrato social e discutir metas tributárias.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Contadores Registrados (CRC Ativo):</strong>
                    Seu negócio é acompanhado por profissionais habilitados com registro no Conselho Regional de Contabilidade ({COMPANY_INFO.crc}).
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Sem Tickets ou Fila de Espera:</strong>
                    Tire dúvidas no WhatsApp ou agende um horário para ser atendido pessoalmente no mesmo dia.
                  </div>
                </div>
              </div>

              {/* Botão de Agendamento Presencial */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneRaw}?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20visita%20ao%20escrit%C3%B3rio%20na%20Rua%20Batista%20de%20Carvalho.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs group"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span>Agendar uma Visita Presencial no WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Mapa Interativo embutido (6 colunas) */}
          <div className="lg:col-span-6 sticky top-24">
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-md">
              
              {/* Top bar do mapa */}
              <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="font-semibold">Localização no Centro de Bauru</span>
                </div>
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white inline-flex items-center gap-1 font-medium transition-colors"
                >
                  <span>Abrir em tela cheia</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Iframe do Google Maps */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full bg-slate-100">
                <iframe
                  title="Mapa Real Assessoria Contábil Bauru"
                  src="https://maps.google.com/maps?q=Rua%20Batista%20de%20Carvalho%2C%2012-72%2C%20Bauru%20-%20SP&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* Rodapé do Card do Mapa com instrução */}
              <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Rua Batista de Carvalho 12-72, Bauru - SP</span>
                </div>
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-rose-600 hover:text-rose-700 underline underline-offset-2 shrink-0"
                >
                  Traçar rota no GPS →
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
