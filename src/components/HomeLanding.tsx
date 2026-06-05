import React from 'react';
import { ArrowRight, ShoppingBag, QrCode, Medal, ExternalLink } from 'lucide-react';
import { Merchant } from '../types';

interface HomeLandingProps {
  onStartClick: () => void;
  featuredStores: Merchant[];
  onStoreClick: (storeId: string) => void;
  onViewAllStores: () => void;
}

export default function HomeLanding({ onStartClick, featuredStores, onStoreClick, onViewAllStores }: HomeLandingProps) {
  return (
    <div className="pb-16 text-slate-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 px-4 md:px-16 max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="z-10 text-center lg:text-left space-y-6 animate-in fade-in-50 duration-500">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 font-semibold text-xs md:text-sm shadow-sm backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Sorteios Oficiais Todo Mês</span>
            </div>
            
            <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black text-white leading-tight select-none">
              Compre em Louveira e concorra a <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 underline decoration-emerald-500/30 decoration-4">prêmios em dinheiro</span> todo mês!
            </h1>
            
            <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Valorize os lojistas de Louveira e transforme suas notas fiscais cotidianas em chances reais de ganhar. A cada R$ 500 em compras, um cupom digital é emitido.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <button 
                onClick={onStartClick}
                className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-4 rounded-xl font-bold text-base shadow-[0_4px_25px_rgba(16,185,129,0.3)] hover:shadow-[0_4px_35px_rgba(16,185,129,0.45)] hover:scale-[1.03] transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer duration-150"
              >
                Quero Participar
                <ArrowRight size={18} />
              </button>
              
              <a 
                href="#como-funciona"
                className="border border-white/20 text-white hover:bg-white/5 px-8 py-4 rounded-xl font-bold text-base transition-colors flex items-center justify-center gap-2 duration-150"
              >
                Como Funciona
              </a>
            </div>
          </div>

          {/* Premium Ticket Card Visual (Bento Medium) */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/15 to-teal-400/5 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
            
            <div className="relative bg-gradient-to-br from-slate-900 to-black text-white p-6 md:p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden border border-white/10 transition-transform duration-500 hover:scale-[1.01]">
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <img 
                      alt="Logo Premium" 
                      className="h-8 object-contain" 
                      src="https://lh3.googleusercontent.com/aida/AP1WRLsZG89K8j4tH_Pcv6Y57K9S_R-21LxODLc6orLjUjy_Z86YRoSJm65UDKWLjyPERteziOtbv4djv5QMy5xGzq6T3pGKXM6MQ92zrhLwrCfKGj-IfSfGeTV3uv_KQ-tnOxip0NNVOwHL3_SACW6IDvvzk5y4ADe3TRkMd-8bhSUzbHlcNUDc_7drH7MAvBmJK0hrTRFKJTeZXLClKPz20Fi1W6w3YqPD0Y3Z2mP0eyEb2oD9JkPDbkt_igCL" 
                    />
                    <span className="font-headline font-bold text-sm tracking-widest text-[#6ffbbe]">LOUVEIRA PREMIADA</span>
                  </div>
                  
                  <div className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.15)]">
                    Próximo Sorteio
                  </div>
                </div>
                
                <div className="py-4">
                  <p className="text-slate-405 font-semibold text-xs tracking-wider uppercase">GRANDE PRÊMIO DE REVEILLON</p>
                  <p className="text-white font-headline text-3xl sm:text-4xl lg:text-5xl font-black leading-none mt-2 drop-shadow-[0_0_20px_rgba(255,255,255,0.15)]">
                    R$ 5.000,00
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10">
                    <p className="text-slate-400 text-xs font-semibold uppercase">DATA DO SORTEIO</p>
                    <p className="text-[#ffb95f] font-bold text-lg">30 DE NOV</p>
                  </div>
                  
                  <div className="bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10">
                    <p className="text-slate-400 text-xs font-semibold uppercase">PARTICIPANTES</p>
                    <p className="text-white font-bold text-lg">1.240+</p>
                  </div>
                </div>
              </div>
              
              {/* Backing Decors */}
              <img 
                alt="Fundo decorativo de prêmio" 
                className="absolute -right-16 -bottom-16 w-52 opacity-10 grayscale pointer-events-none rotate-12 transition-transform duration-700 hover:rotate-6" 
                src="https://lh3.googleusercontent.com/aida/AP1WRLtX3K2iMCru7hjmW8uq552UHrxyhP_e1WyTfTcnuSxAy1F8awUg08wb8DwG9ICSq_zrcIl0MSQ3Rg1SQEujz9TDCy3__3gL7cobtyG-GbJCVwGXTbgBh54ciRI9_Ch8Zk8eZXsq61gNPSqu8cf_HLHXK_xGvVj5LBEPqnf6Hi-KkSVc7BuKA7lka1cIw2CqOs-LkUtMq6IxbZESkxxjlTGeFYbGkCeqVHLjrWMq0m5uIMeEWarZo_3czEHU"
              />
            </div>
          </div>
          
        </div>
      </section>

      {/* "Como participar?" Section */}
      <section className="py-16 md:py-24 bg-[#0a0d1b]/40 border-y border-white/5 px-4 md:px-16" id="como-funciona">
        <div className="max-w-[1240px] mx-auto">
          <div className="text-center mb-16 space-y-3">
            <h2 className="font-headline text-3xl font-extrabold text-white">Como participar?</h2>
            <p className="text-slate-400 max-w-lg mx-auto">Siga o passo a passo e garanta sua chance de faturar prêmios</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Step 1 */}
            <div className="glass-card p-8 rounded-2xl transition-all relative overflow-hidden group">
              <div className="absolute -top-4 -right-2 p-4 opacity-5 group-hover:opacity-15 transition-opacity select-none">
                <span className="text-8xl font-black text-emerald-400/25">1</span>
              </div>
              <div className="w-14 h-14 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-xl flex items-center justify-center mb-6">
                <ShoppingBag size={28} />
              </div>
              <h3 className="font-headline text-lg font-bold mb-3 text-white">1. Compre R$ 500</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Realize suas compras em qualquer um dos lojistas ou prestadores credenciados em Louveira. Guarde e acumule suas notas!
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="glass-card p-8 rounded-2xl transition-all relative overflow-hidden group">
              <div className="absolute -top-4 -right-2 p-4 opacity-5 group-hover:opacity-15 transition-opacity select-none">
                <span className="text-8xl font-black text-emerald-400/25">2</span>
              </div>
              <div className="w-14 h-14 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-xl flex items-center justify-center mb-6">
                <QrCode size={28} />
              </div>
              <h3 className="font-headline text-lg font-bold mb-3 text-white">2. Escaneie o QR Code</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Entre no app, aponte a câmera para os dados do QR code ou digite os dados da nota. É fácil e totalmente seguro.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="glass-card p-8 rounded-2xl transition-all relative overflow-hidden group">
              <div className="absolute -top-4 -right-2 p-4 opacity-5 group-hover:opacity-15 transition-opacity select-none">
                <span className="text-8xl font-black text-emerald-400/25">3</span>
              </div>
              <div className="w-14 h-14 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-xl flex items-center justify-center mb-6">
                <Medal size={28} />
              </div>
              <h3 className="font-headline text-lg font-bold mb-3 text-white">3. Ganhe seu número</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Feito! Seus bilhetes eletrônicos serão emitidos automaticamente e você participará dos sorteios milionários.
              </p>
            </div>
            
          </div>
        </div>
      </section>

      {/* Featured Stores Section */}
      <section className="py-16 md:py-24 px-4 md:px-16" id="lojas">
        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-3 text-center sm:text-left">
              <h2 className="font-headline text-3xl font-extrabold text-white">Lojas Parceiras</h2>
              <p className="text-slate-400 text-sm">Confira alguns dos estabelecimentos locais participantes do programa</p>
            </div>
            
            <button 
              onClick={onViewAllStores}
              className="text-emerald-400 font-bold text-sm hover:text-emerald-300 hover:underline flex items-center gap-1 group whitespace-nowrap"
            >
              Ver todas as 150+ lojas
              <ExternalLink size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Grid of Stores */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {featuredStores.slice(0, 6).map((store) => (
              <div 
                key={store.id}
                onClick={() => onStoreClick(store.id)}
                className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center gap-4 cursor-pointer group"
              >
                <div className="w-20 h-20 bg-[#0a0c16] rounded-full flex items-center justify-center overflow-hidden grayscale group-hover:grayscale-0 transition-all border border-white/5 shadow-inner">
                  <img 
                    alt={store.name} 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                    src={store.imageUrl}
                  />
                </div>
                <span className="text-sm font-semibold text-slate-100 text-center line-clamp-1 group-hover:text-emerald-400 transition-colors">
                  {store.name}
                </span>
                <span className="text-xs bg-white/5 text-slate-400 px-2.5 py-0.5 rounded-full font-medium border border-white/5">
                  {store.categoryLabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 px-4 md:px-16">
        <div className="max-w-[1240px] mx-auto bg-gradient-to-r from-emerald-950 to-slate-950 rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden text-center space-y-6 shadow-2xl border border-white/5">
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          
          <h2 className="font-headline text-white text-2xl md:text-3xl font-extrabold relative z-10">
            Pronto para começar a ganhar?
          </h2>
          
          <p className="text-emerald-100 text-sm md:text-base max-w-2xl mx-auto relative z-10 leading-relaxed">
            Seja parceiro do comércio de Louveira e concorra de forma rápida e segura. O cadastro é gratuito e leva menos de 2 minutos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10 pt-4">
            <button 
              onClick={onStartClick}
              className="bg-white text-slate-950 hover:bg-slate-100 px-8 py-4 rounded-full font-extrabold text-base shadow-[0_4px_20px_rgba(255,255,255,0.25)] hover:scale-[1.02] transition-all active:scale-95 cursor-pointer duration-150"
            >
              Registrar Nota Fiscal
            </button>
            <button 
              onClick={onStartClick}
              className="bg-white/5 backdrop-blur-md text-white border border-white/10 px-8 py-4 rounded-full font-semibold text-base hover:bg-white/10 transition-colors duration-150"
            >
              Baixar Aplicativo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
