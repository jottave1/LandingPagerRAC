import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/accountingData';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  ExternalLink,
  ShieldCheck,
  Building
} from 'lucide-react';

interface ContactSectionProps {
  prefilledService?: string;
}

export function ContactSection({ prefilledService }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    segment: 'Serviços em Geral',
    revenue: 'Até R$ 30.000 / mês',
    service: prefilledService || 'Diagnóstico Tributário Completo',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleSendWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Olá Real Assessoria Contábil!\n` +
      `Gostaria de uma proposta/diagnóstico:\n` +
      `• Nome: ${formData.name || 'Empresário'}\n` +
      `• E-mail: ${formData.email || 'Não informado'}\n` +
      `• Ramo: ${formData.segment}\n` +
      `• Faturamento: ${formData.revenue}\n` +
      `• Serviço: ${formData.service}\n` +
      (formData.message ? `• Mensagem: ${formData.message}` : '')
    );
    window.open(`https://wa.me/${COMPANY_INFO.phoneRaw}?text=${text}`, '_blank');
  };

  return (
    <section id="contato" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Info & Address */}
          <div className="lg:col-span-5">
            <div className="text-xs font-semibold text-rose-600 uppercase tracking-wider mb-2">
              Atendimento Consultivo
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Dê o primeiro passo para organizar suas finanças
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
              Preencha o formulário para receber uma proposta personalizada ou fale imediatamente com um contador consultor em nossos canais diretos.
            </p>

            {/* Business Contact Cards */}
            <div className="space-y-4 mb-8">
              
              {/* Address */}
              <div className="flex items-start gap-3.5 p-4 rounded-xl border border-slate-200 bg-slate-50/60">
                <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">Endereço da Sede</div>
                  <div className="text-sm font-semibold text-slate-800">{COMPANY_INFO.address}</div>
                  <div className="text-xs text-slate-500">Centro · Bauru, SP</div>
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700 mt-1"
                  >
                    <span>Ver no Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div className="flex items-start gap-3.5 p-4 rounded-xl border border-slate-200 bg-slate-50/60">
                <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">Telefone & WhatsApp</div>
                  <div className="text-sm font-bold text-slate-900">{COMPANY_INFO.phoneDisplay}</div>
                  <div className="text-xs text-slate-500">Atendimento rápido em minutos</div>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:text-emerald-800 mt-1"
                  >
                    <span>Iniciar conversa no WhatsApp</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5 p-4 rounded-xl border border-slate-200 bg-slate-50/60">
                <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">E-mail Oficial</div>
                  <a 
                    href={`mailto:${COMPANY_INFO.email}`} 
                    className="text-sm font-semibold text-slate-800 hover:text-rose-600 transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <div className="text-xs text-slate-500">Envio de documentos e propostas</div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3.5 p-4 rounded-xl border border-slate-200 bg-slate-50/60">
                <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">Horário de Funcionamento</div>
                  <div className="text-xs sm:text-sm text-slate-700">{COMPANY_INFO.hours}</div>
                  <div className="text-xs text-slate-500">{COMPANY_INFO.crc}</div>
                </div>
              </div>

            </div>

            {/* Trust badge */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3 text-xs text-slate-600">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Garantia de sigilo profissional e conformidade irrestrita com a LGPD.</span>
            </div>

          </div>

          {/* Right Column: High-Conversion Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Mensagem Recebida com Sucesso!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Obrigado pelo contato! Um dos nossos contadores consultores já está analisando seus dados e entrará em contato em breve pelo telefone/WhatsApp informado.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleSendWhatsAppDirect}
                      className="px-5 py-2.5 text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 rounded-lg transition-colors shadow-xs"
                    >
                      Agilizar Atendimento no WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          segment: 'Serviços em Geral',
                          revenue: 'Até R$ 30.000 / mês',
                          service: 'Diagnóstico Tributário Completo',
                          message: '',
                        });
                      }}
                      className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                    >
                      Enviar outra solicitação
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-200 pb-4 mb-4">
                    <h3 className="text-lg font-bold text-slate-900">
                      Solicitar Diagnóstico ou Proposta Personalizada
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Sem taxa de adesão · Resposta em até 2 horas úteis
                    </p>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Roberto Silva"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-slate-800"
                    />
                  </div>

                  {/* Phone and Email in two columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                        WhatsApp / Telefone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(14) 99999-9999"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-slate-800"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                        E-mail Profissional *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="contato@suaempresa.com.br"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Segment and Revenue */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                        Ramo de Atuação
                      </label>
                      <select
                        value={formData.segment}
                        onChange={(e) => setFormData({ ...formData, segment: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-slate-800"
                      >
                        <option value="Prestação de Serviços">Prestação de Serviços</option>
                        <option value="Comércio Varejista / Atacadista">Comércio Varejista / Atacadista</option>
                        <option value="Tecnologia & Software">Tecnologia & Software</option>
                        <option value="Saúde & Clínicas">Saúde & Clínicas</option>
                        <option value="Construção & Engenharia">Construção & Engenharia</option>
                        <option value="Outro / Quero Abrir Empresa">Quero Abrir Empresa</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                        Faturamento Médio Mensal
                      </label>
                      <select
                        value={formData.revenue}
                        onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-slate-800"
                      >
                        <option value="Ainda não fatura (Nova empresa)">Ainda não fatura (Nova empresa)</option>
                        <option value="Até R$ 30.000 / mês">Até R$ 30.000 / mês</option>
                        <option value="De R$ 30.000 a R$ 100.000 / mês">De R$ 30.000 a R$ 100.000 / mês</option>
                        <option value="De R$ 100.000 a R$ 300.000 / mês">De R$ 100.000 a R$ 300.000 / mês</option>
                        <option value="Acima de R$ 300.000 / mês">Acima de R$ 300.000 / mês</option>
                      </select>
                    </div>
                  </div>

                  {/* Primary Service Selected */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Serviço Principal de Interesse
                    </label>
                    <input
                      type="text"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-slate-800"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Detalhes ou Dúvidas Adicionais (Opcional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Conte um pouco sobre sua situação atual (ex: quer migrar de contador, abrir filial, regularizar pendências)..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-slate-800 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs sm:text-sm font-bold text-white bg-rose-500 hover:bg-rose-600 active:bg-rose-700 rounded-lg shadow-sm transition-all disabled:opacity-60"
                    >
                      {loading ? (
                        <span>Enviando dados...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Enviar Solicitação de Diagnóstico</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-center text-[11px] text-slate-500 pt-1">
                    Prefere falar agora? Ligue ou mande mensagem no{' '}
                    <a href={COMPANY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-rose-600 hover:underline">
                      (14) 99772-7466
                    </a>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
