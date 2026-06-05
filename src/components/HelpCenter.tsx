import React, { useState } from 'react';
import { Search, HelpCircle, Ticket, Gift, User, Phone, Mail, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { initialFaqs } from '../types';

export default function HelpCenter() {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = initialFaqs.filter(faq => {
    return faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
           faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const categories = [
    { label: 'Como Funciona', desc: 'Regras e participação', icon: HelpCircle },
    { label: 'Números da Sorte', desc: 'Cupons e pontuações', icon: Ticket },
    { label: 'Prêmios', desc: 'Premiações e sorteios', icon: Gift },
    { label: 'Minha Conta', desc: 'Dados cadastrados', icon: User },
  ];

  return (
    <div className="pb-16 px-4 md:px-16 py-6 md:py-8 max-w-[900px] mx-auto text-slate-100 animate-in fade-in duration-300">
      
      {/* Hero Section */}
      <section className="text-center py-6 space-y-4">
        <h2 className="font-headline text-3xl font-black text-white">
          Como podemos ajudar?
        </h2>
        <p className="text-slate-400 text-sm md:text-base font-medium">
          Encontre respostas rápidas para suas dúvidas ou entre em contato com nosso time de assistência técnica.
        </p>
        
        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto pt-2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Pesquisar por tema (ex: cupom, sorteio...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-slate-900/60 border border-white/10 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all font-medium text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] text-sm placeholder:text-slate-500"
          />
        </div>
      </section>

      {/* Category Bento Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8 md:my-12">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <div 
              key={i}
              className="glass-panel border border-white/10 p-5 rounded-xl flex flex-col items-center text-center cursor-pointer hover:border-emerald-500/40 hover:bg-white/5 hover:scale-[1.02] transition-all group"
            >
              <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mb-3 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all duration-200">
                <Icon size={20} />
              </div>
              <span className="font-bold text-xs sm:text-sm text-slate-100 line-clamp-1">{cat.label}</span>
              <span className="text-[10px] text-slate-400 mt-1 font-semibold">{cat.desc}</span>
            </div>
          );
        })}
      </section>

      {/* FAQ Accordion */}
      <section className="mb-12 space-y-4">
        <h3 className="font-headline text-lg font-bold text-white mb-4">
          Dúvidas Frequentes
        </h3>
        
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-8 glass-panel border border-white/10 rounded-xl">
            <p className="text-slate-400 text-xs font-semibold">Nenhuma resposta encontrada para sua pesquisa.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className="glass-panel border border-white/10 rounded-xl overflow-hidden shadow-2xl transition-all duration-300"
                >
                  <button 
                     onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                     className={`w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none transition-colors ${
                       isOpen ? 'bg-white/5' : 'hover:bg-white/2'
                     }`}
                  >
                    <span className="font-bold text-sm text-slate-100">{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp size={16} className="text-emerald-400" />
                    ) : (
                      <ChevronDown size={16} className="text-slate-400" />
                    )}
                  </button>
                  
                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-white/5 animate-in fade-in slide-in-from-top-2 duration-300 font-medium bg-black/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Contact Support Area */}
      <section className="bg-emerald-500/5 border border-emerald-500/15 rounded-2xl p-6 lg:p-8 text-center space-y-4 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-emerald-500/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/25">
          <MessageSquare size={24} />
        </div>
        
        <h4 className="font-headline text-base md:text-lg font-bold text-emerald-400">Ainda precisa de ajuda?</h4>
        <p className="text-slate-300 text-xs sm:text-sm font-semibold max-w-lg mx-auto">Nosso suporte está disponível de segunda a sexta, das 09h às 17h, para te auxiliar.</p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2 relative z-10">
          <a 
            href="https://wa.me/5519999999999" 
            target="_blank" 
            rel="noreferrer"
            className="bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(16,185,129,0.2)] hover:shadow-[0_4px_25px_rgba(16,185,129,0.45)] transition-all duration-150 active:scale-95"
          >
            WhatsApp Sorteio
          </a>
          
          <a 
            href="mailto:suporte@louveirapremiada.sp.gov.br" 
            className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <Mail size={14} />
            Enviar E-mail
          </a>
        </div>
      </section>

    </div>
  );
}
