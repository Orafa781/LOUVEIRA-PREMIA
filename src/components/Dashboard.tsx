import React from 'react';
import { Calendar, Award, ReceiptText, ChevronRight, ShoppingCart, HelpCircle, FileText, ArrowRight, ExternalLink } from 'lucide-react';
import { Receipt, Merchant, UserState } from '../types';

interface DashboardProps {
  user: UserState;
  recentReceipts: Receipt[];
  onScanClick: () => void;
  onViewTicketsClick: () => void;
  onHelpClick: () => void;
  onLojistaClick: () => void;
}

export default function Dashboard({
  user,
  recentReceipts,
  onScanClick,
  onViewTicketsClick,
  onHelpClick,
  onLojistaClick
}: DashboardProps) {
  // calculate progress toward next R$ 500 ticket coupon
  const currentAccumulated = 350; // default mocked accumulated value
  const targetForTicket = 500;
  const progressPercentage = (currentAccumulated / targetForTicket) * 100;

  return (
    <div className="pb-16 px-4 md:px-16 py-6 md:py-8 max-w-[1240px] mx-auto text-slate-100">
      
      {/* Welcome Header */}
      <section className="mb-8 space-y-1 animate-in fade-in duration-300">
        <h2 className="font-headline text-2xl md:text-3xl font-black text-white">
          Olá, {user.name}
        </h2>
        <p className="text-sm md:text-base text-slate-400 font-medium">
          Confira suas chances de ganhar e gerencie suas notas fiscais de Louveira.
        </p>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Main Prize Highlight (Bento Large - span 8) */}
        <div className="col-span-12 md:col-span-8 bg-gradient-to-br from-slate-900 to-black text-white rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden group min-h-[300px] flex flex-col justify-between border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500 opacity-5 blur-3xl -mr-28 -mt-28"></div>
          
          <div className="relative z-10 space-y-4">
            <span className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(245,158,11,0.1)]">
              <Calendar size={13} />
              Próximo Sorteio: 30 de Outubro
            </span>
            
            <h3 className="font-headline text-3xl font-black leading-tight">
              Prêmio Principal:<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]">R$ 10.000,00</span>
            </h3>
            
            <p className="text-slate-300 text-sm max-w-md font-medium">
              Continue registrando suas notas fiscais e cupons de Louveira para emitir mais números da sorte e aumentar suas chances.
            </p>
          </div>

          <div className="relative z-10 pt-6 space-y-2">
            <div className="flex justify-between items-end text-xs font-bold text-slate-300">
              <span className="uppercase tracking-wider">Progresso para próximo cupom</span>
              <span className="font-mono text-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.3)] font-bold">R$ {currentAccumulated} / R$ {targetForTicket}</span>
            </div>
            
            <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden border border-white/5">
              <div 
                className="bg-[#10b981] h-full duration-1000 ease-out shadow-[0_0_15px_rgba(16,185,129,0.6)]"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tickets Counter (Bento Small - span 4) */}
        <div className="col-span-12 md:col-span-4 glass-panel border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col items-center justify-between text-center min-h-[300px]">
          <div className="w-16 h-16 rounded-full bg-emerald-505/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.15)] animate-pulse">
            <Award size={36} />
          </div>
          
          <div className="space-y-1 my-4">
            <span className="text-slate-400 font-bold text-xs uppercase tracking-wider">Seus Números da Sorte</span>
            <p className="font-headline text-6xl font-black text-white leading-none transition-all hover:scale-105 duration-150 drop-shadow-[0_0_20px_rgba(16,185,129,0.35)]">
              {user.ticketsCount}
            </p>
          </div>

          <button 
            onClick={onViewTicketsClick}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-[0_4px_15px_rgba(16,185,129,0.25)] hover:shadow-[0_4px_25px_rgba(16,185,129,0.4)] active:scale-95 duration-100 cursor-pointer"
          >
            Ver Meus Números
          </button>
        </div>

        {/* Recent Registrations Table (Bento Full column - span 12) */}
        <div className="col-span-12 glass-panel border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
          <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center bg-white/2">
            <h3 className="font-headline text-base md:text-lg font-bold text-white">
              Registros Recentes
            </h3>
            <button 
              onClick={onViewTicketsClick}
              className="text-emerald-450 hover:text-emerald-350 font-bold text-sm tracking-wide flex items-center gap-0.5 transition-colors"
            >
              Ver tudo <ChevronRight size={16} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[500px]">
              <thead className="bg-[#121526] text-slate-300 text-xs font-bold uppercase tracking-wider border-b border-white/5">
                <tr>
                  <th className="px-6 py-4">Loja / Estabelecimento</th>
                  <th className="px-6 py-4">Data</th>
                  <th className="px-6 py-4">Valor</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentReceipts.slice(0, 3).map((receipt) => (
                  <tr key={receipt.id} className="hover:bg-white/2 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-emerald-400">
                          <ShoppingCart size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-100">{receipt.merchantName}</p>
                          <p className="text-xs text-slate-400 font-mono font-medium">{receipt.noteNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-300 font-medium pb-4">
                      {receipt.date}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-white font-mono">
                      R$ {receipt.amount.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                        receipt.status === 'Processado' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]' 
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.1)]'
                      }`}>
                        {receipt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lojas Recomendadas (Asymmetric Bento Card - span 6) */}
        <div className="col-span-12 md:col-span-6 glass-panel border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col justify-between">
          <div className="space-y-1 mb-4">
            <h3 className="font-headline text-base md:text-lg font-bold text-white">
              Lojas Recomendadas
            </h3>
            <p className="text-slate-400 text-xs font-medium">Estes estabelecimentos oferecem cupons acelerados!</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/3 p-4 rounded-xl flex items-center gap-3 border border-white/5 hover:bg-white/7 hover:translate-y-[-2px] transition-all duration-200 cursor-pointer">
              <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center font-bold border border-emerald-500/20 font-headline text-lg">
                S
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-slate-100 text-sm truncate">Sacolão Louveira</p>
                <p className="text-xs text-emerald-450 font-semibold">Ganhe 2x pontos</p>
              </div>
            </div>

            <div className="bg-white/3 p-4 rounded-xl flex items-center gap-3 border border-white/5 hover:bg-white/7 hover:translate-y-[-2px] transition-all duration-200 cursor-pointer">
              <div className="w-12 h-12 bg-amber-500/10 text-amber-400 rounded-full flex items-center justify-center font-bold border border-amber-500/20 font-headline text-lg">
                F
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-slate-100 text-sm truncate">Farmácia Vida</p>
                <p className="text-xs text-slate-450 font-sans">3km de distância</p>
              </div>
            </div>
          </div>
        </div>

        {/* Help Panel (Asymmetric Bento Card - span 6) */}
        <div className="col-span-12 md:col-span-6 glass-panel border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col justify-between">
          <div className="space-y-1.5">
            <h3 className="font-headline text-base md:text-lg font-bold text-white">
              Precisa de Ajuda?
            </h3>
            <p className="text-slate-300 text-xs md:text-sm font-medium leading-relaxed">
              Consulte as regras oficiais e tire todas as suas dúvidas sobre o funcionamento do sorteio municipal no canal de suporte.
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            <button 
              onClick={onHelpClick}
              className="flex-1 bg-white/5 border border-white/10 text-white font-semibold py-3.5 px-4 rounded-xl text-xs sm:text-sm hover:bg-white/10 transition-colors cursor-pointer"
            >
              Dúvidas Frequentes
            </button>
            <button 
              onClick={onLojistaClick}
              className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer shadow-[0_4px_15px_rgba(16,185,129,0.2)]"
            >
              Vantagens Comércio
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
