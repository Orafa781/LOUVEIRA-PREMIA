import React, { useState } from 'react';
import { Ticket, Star, Filter, Download, Info, Search, HelpCircle, ChevronDown, CheckCheck, Landmark } from 'lucide-react';
import { LuckyNumber } from '../types';

interface TicketExtractProps {
  luckyNumbers: LuckyNumber[];
  onRulesClick: () => void;
}

export default function TicketExtract({ luckyNumbers, onRulesClick }: TicketExtractProps) {
  const [filter, setFilter] = useState<'ALL' | 'GANHADOR' | 'VÁLIDO' | 'PENDENTE'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTickets = luckyNumbers.filter(ticket => {
    const matchesSearch = ticket.ticketNumber.includes(searchTerm) || ticket.merchantName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'ALL' || ticket.gameStatus === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="pb-16 px-4 md:px-16 py-6 md:py-8 max-w-[1240px] mx-auto text-slate-800 animate-in fade-in duration-300">
      
      {/* Summary Dashboard (Asymmetric Bento Style) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Main Stats Card (Bento Large - span 2) */}
        <div className="md:col-span-2 bg-[#10b981] text-white rounded-2xl p-6 lg:p-8 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10">
            <p className="font-bold text-xs uppercase tracking-widest text-[#00422b]/80 mb-1">Total de Bilhetes Gerados de Louveira</p>
            <h2 className="font-headline text-5xl font-black leading-none mb-2">128</h2>
            <p className="text-emerald-50 text-sm font-medium">Você já está participando de forma ativa no tradicional sorteio de Reveillon!</p>
          </div>
          
          <div className="mt-6 flex gap-4 z-10">
            <div className="bg-[#00422b]/10 rounded-xl p-3 flex-1 border border-emerald-450">
              <span className="text-xs uppercase tracking-wider text-[#00422b] font-bold block">Próximo Sorteio</span>
              <span className="font-headline text-[#00422b] text-base md:text-lg font-black block">30 DEZ</span>
            </div>
            <div className="bg-[#00422b]/10 rounded-xl p-3 flex-1 border border-emerald-450">
              <span className="text-xs uppercase tracking-wider text-[#00422b] font-bold block">Prêmio Estimado</span>
              <span className="font-headline text-[#ffddb8] text-base md:text-lg font-black block">R$ 50.000</span>
            </div>
          </div>

          <div className="absolute -right-8 -bottom-8 opacity-10">
            <Ticket size={160} className="rotate-12" />
          </div>
        </div>

        {/* Secondary Stat Card (Bento Small) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-between text-center">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-[#4059aa] flex items-center justify-center border border-blue-105 shadow-xs">
            <Star size={24} className="fill-[#4059aa]" />
          </div>
          
          <div className="space-y-1 my-4">
            <p className="text-slate-400 font-bold text-xs tracking-wider uppercase">Novos para o sorteio</p>
            <h3 className="font-headline text-4xl font-extrabold text-[#4059aa]">05</h3>
            <p className="text-[10px] text-slate-500 font-medium">Gerados nos últimos 7 dias corridos</p>
          </div>

          <button 
            onClick={onRulesClick}
            className="text-[#006c49] text-xs font-bold hover:underline"
          >
            Ver detalhamento
          </button>
        </div>

      </section>

      {/* Lucky Numbers Statement List */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="font-headline text-lg sm:text-xl font-bold text-[#0b1c30]">
            Histórico de Números
          </h3>
          
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {/* Search Filter bar */}
            <div className="relative flex-grow sm:flex-grow-0 sm:w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder="Nº ou Loja..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-medium focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>

            <button 
              onClick={() => {
                // cycle filters
                const filterCycle: ('ALL' | 'GANHADOR' | 'VÁLIDO' | 'PENDENTE')[] = ['ALL', 'GANHADOR', 'VÁLIDO', 'PENDENTE'];
                const nextIndex = (filterCycle.indexOf(filter) + 1) % filterCycle.length;
                setFilter(filterCycle[nextIndex]);
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold whitespace-nowrap cursor-pointer select-none"
            >
              <Filter size={12} />
              Filtrar: <span className="text-[#006c49] font-bold">{filter}</span>
            </button>

            <button 
              onClick={() => alert('Exportando bilhetes no formato PDF/XLS...')}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100 border border-[#bbcabf] text-xs font-semibold"
            >
              <Download size={12} />
              Exportar
            </button>
          </div>
        </div>

        {/* Tickets entries */}
        <div className="space-y-4">
          {filteredTickets.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-150">
              <p className="text-slate-550 text-sm font-medium">Nenhum bilhete corresponde aos critérios de pesquisa selecionados.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTickets.map((ticket) => (
                <div 
                  key={ticket.id}
                  className="grid grid-cols-1 md:grid-cols-12 items-center p-4 md:p-6 bg-white border border-slate-200 rounded-xl hover:border-emerald-250 hover:shadow-xs transition-all group"
                >
                  <div className="col-span-12 md:col-span-3 flex items-center gap-2">
                    <span className="font-headline text-lg md:text-xl font-extrabold tracking-widest text-[#006c49]">
                      {ticket.ticketNumber}
                    </span>
                    <span className="md:hidden ml-auto">
                      <span className={`px-2.5 py-0.5 text-[10px] font-black rounded-full uppercase border ${
                        ticket.gameStatus === 'GANHADOR' 
                          ? 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse' 
                          : ticket.gameStatus === 'PENDENTE' 
                          ? 'bg-slate-50 text-slate-500 border-slate-200' 
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      }`}>
                        {ticket.gameStatus}
                      </span>
                    </span>
                  </div>

                  <div className="col-span-12 md:col-span-4 mt-3 md:mt-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-slate-150 flex items-center justify-center shrink-0">
                        <Landmark size={14} className="text-slate-650" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-800">{ticket.merchantName}</p>
                        <p className="text-[10px] text-slate-400 font-mono">{ticket.nfeNumber}</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-2 text-xs sm:text-sm text-slate-500 font-medium mt-2 md:mt-0 font-mono">
                    {ticket.issueDate}
                  </div>

                  <div className="col-span-12 md:col-span-3 text-right hidden md:block">
                    <span className={`px-3 py-1 rounded-full text-xs font-black border uppercase ${
                      ticket.gameStatus === 'GANHADOR' 
                        ? 'bg-[#ffddb8] text-[#855300] border-amber-300 animate-pulse shadow-xs' 
                        : ticket.gameStatus === 'PENDENTE' 
                        ? 'bg-slate-100 text-slate-500 border-slate-200' 
                        : 'bg-emerald-100/50 text-[#006c49] border-emerald-200'
                    }`}>
                      {ticket.gameStatus}
                    </span>
                  </div>

                  {/* Mobile responsive ticket actions */}
                  <div className="col-span-12 md:hidden mt-3 pt-2.5 border-t border-slate-100 flex justify-between items-center text-xs">
                    <p className="text-slate-400 font-semibold font-mono">Emissão: {ticket.issueDate}</p>
                    <button 
                      onClick={() => alert(`NF-e ${ticket.nfeNumber} emitida no estabelecimento ${ticket.merchantName}`)}
                      className="text-[#006c49] font-bold"
                    >
                      Ver Recibo
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Helpful bottom informational banner */}
      <section className="mt-12 p-6 bg-emerald-50/50 border border-emerald-100 rounded-2xl flex flex-col md:flex-row items-center gap-6">
        <div className="w-14 h-14 bg-emerald-100 text-[#006c49] rounded-full shrink-0 flex items-center justify-center">
          <Info size={28} />
        </div>
        
        <div className="flex-1 text-center md:text-left space-y-1">
          <h4 className="font-headline text-base font-bold text-[#0b1c30]">Como os números são calculados?</h4>
          <p className="text-xs text-slate-650 leading-relaxed font-medium">
            A cada R$ 50,00 acumulados em cupons fiscais emitidos com o seu CPF nos lojistas cadastrados em Louveira, o sistema gera 01 número eletrônico automaticamente. Seus bilhetes e créditos são processados em até 24 horas após a validação física ou do QR Code.
          </p>
        </div>

        <button 
          onClick={onRulesClick}
          className="bg-[#006c49] hover:bg-[#005236] text-white px-5 py-3 rounded-xl font-bold text-xs whitespace-nowrap transition-colors"
        >
          Regulamento Oficial
        </button>
      </section>

    </div>
  );
}
