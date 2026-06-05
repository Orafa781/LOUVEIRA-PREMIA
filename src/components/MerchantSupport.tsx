import React from 'react';
import { TrendingUp, UserCheck, HeartHandshake, QrCode, ClipboardList, HelpCircle } from 'lucide-react';

export default function MerchantSupport() {
  const handleTalkToAdvisor = () => {
    window.open('https://wa.me/5519999999999', '_blank');
  };

  return (
    <div className="pb-16 px-4 md:px-16 py-6 md:py-8 max-w-[1240px] mx-auto text-slate-800 animate-in fade-in duration-300">
      
      {/* Hero Section */}
      <section className="mb-10 text-center md:text-left space-y-4">
        <span className="inline-block bg-[#eff4ff] text-[#1d3989] px-4 py-1.5 rounded-full font-bold text-xs">
          Solução para Comerciantes de Louveira
        </span>
        
        <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-black text-[#0b1c30] leading-tight">
          Aumente suas vendas com o <span className="text-[#006c49]">Premia Louveira</span>
        </h1>
        
        <p className="text-slate-550 text-sm md:text-base max-w-2xl font-medium">
          Seja um estabelecimento credenciado no maior programa de fidelidade local e torne-se o destino de compras favorito na cidade de Louveira.
        </p>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
        
        {/* Main Success Stats Growth Chart Card (span 8) */}
        <div className="md:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col justify-between overflow-hidden relative group">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
            <div className="space-y-1">
              <h3 className="font-headline text-lg font-bold text-[#0b1c30]">Crescimento de Faturamento</h3>
              <p className="text-xs text-slate-500 font-medium">Média de aumento reportada por logistas credenciados após 3 meses de adesão.</p>
            </div>
            
            <div className="bg-emerald-50 text-[#006c49] p-3 rounded-xl flex flex-col items-center shrink-0 border border-emerald-100 shadow-xs">
              <span className="font-headline text-xl md:text-2xl font-black leading-none">+27%</span>
              <span className="text-[10px] uppercase font-bold text-[#00422b]/80 mt-0.5">Vendas Reais</span>
            </div>
          </div>

          {/* Simulated stats bar chart using CSS growth heights */}
          <div className="h-44 flex items-end justify-between gap-2 sm:gap-4 px-2 my-2 border-b border-dashed border-slate-200">
            <div className="w-full bg-slate-100 rounded-t-lg h-[35%] hover:bg-slate-200 transition-colors" title="Mês Inicial"></div>
            <div className="w-full bg-slate-100 rounded-t-lg h-[50%] hover:bg-slate-200 transition-colors" title="Mês 1"></div>
            <div className="w-full bg-slate-100 rounded-t-lg h-[45%] hover:bg-slate-200 transition-colors" title="Retorno"></div>
            <div className="w-full bg-slate-100 rounded-t-lg h-[65%] hover:bg-slate-200 transition-colors" title="Mês 2"></div>
            
            <div className="w-full bg-[#10b981] rounded-t-lg h-[95%] relative transition-all shadow-[0_0_12px_rgba(16,185,129,0.3)]">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-1 px-2.5 rounded font-bold whitespace-nowrap opacity-100 transition-all">
                Seu negócio!
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1.5 text-[#006c49] font-bold text-xs">
            <TrendingUp size={16} />
            <span>Projeção baseada em dados auditados de faturamento de Louveira, SP</span>
          </div>
        </div>

        {/* Exclusive Advertising Banner Mockup (span 4) */}
        <div className="md:col-span-4 bg-[#4059aa] text-white rounded-2xl p-6 flex flex-col justify-between border border-blue-500 shadow-sm relative overflow-hidden">
          
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500 rounded-full -ml-16 -mb-16 blur-3xl"></div>
          </div>

          <div className="relative z-10 space-y-2">
            <h3 className="font-headline text-base md:text-lg font-bold">Banner Promocional</h3>
            <p className="text-blue-100 text-xs sm:text-sm leading-relaxed font-semibold">
              Seu estabelecimento recebe o selo oficial "Compre Aqui e Concorra" para expor na vitrine e atrair olhares imediatos.
            </p>
          </div>

          {/* Tactile Mockup of banner */}
          <div className="relative z-10 bg-white rounded-xl p-4 shadow-xl rotate-2 hover:rotate-0 transition-transform duration-500 mt-6 max-w-xs mx-auto">
            <div className="bg-[#006c49] text-white p-4 rounded-lg text-center space-y-2">
              <img 
                alt="Logo White" 
                className="w-10 h-10 mx-auto brightness-0 invert" 
                src="https://lh3.googleusercontent.com/aida/AP1WRLsZG89K8j4tH_Pcv6Y57K9S_R-21LxODLc6orLjUjy_Z86YRoSJm65UDKWLjyPERteziOtbv4djv5QMy5xGzq6T3pGKXM6MQ92zrhLwrCfKGj-IfSfGeTV3uv_KQ-tnOxip0NNVOwHL3_SACW6IDvvzk5y4ADe3TRkMd-8bhSUzbHlcNUDc_7drH7MAvBmJK0hrTRFKJTeZXLClKPz20Fi1W6w3YqPD0Y3Z2mP0eyEb2oD9JkPDbkt_igCL" 
              />
              <p className="font-headline text-base font-black leading-tight uppercase tracking-wider">COMPRE AQUI</p>
              <div className="border-t border-white/20 pt-1.5 text-[9px] font-bold uppercase tracking-widest text-[#ffddb8]">
                e concorra a prêmios
              </div>
            </div>
            
            <div className="mt-3 text-slate-800 text-center flex flex-col items-center gap-1">
              <QrCode size={20} className="text-[#855300]" />
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Escaneie o QR Code no caixa</span>
            </div>
          </div>

        </div>

        {/* Point cards grid */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Points list item 1 */}
          <div className="bg-slate-50 p-6 rounded-2xl flex gap-4 hover:bg-slate-100 transition-all border border-slate-150">
            <div className="bg-[#006c49]/10 p-3 rounded-full h-fit text-[#006c49]">
              <UserCheck size={24} />
            </div>
            <div className="space-y-1">
              <h4 className="font-headline text-base font-bold text-[#0b1c30]">Novos Clientes</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">Os cidadãos de Louveira darão preferência à sua loja para preencher seus CPFs de forma a acumularem pontos.</p>
            </div>
          </div>

          {/* Points list item 2 */}
          <div className="bg-slate-50 p-6 rounded-2xl flex gap-4 hover:bg-slate-100 transition-all border border-slate-150">
            <div className="bg-[#006c49]/10 p-3 rounded-full h-fit text-[#006c49]">
              <HeartHandshake size={24} />
            </div>
            <div className="space-y-1">
              <h4 className="font-headline text-base font-bold text-[#0b1c30]">Fidelização Ativa</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">Crie campanhas personalizadas para que os clientes retornem periodicamente para acumular cupons e prêmios.</p>
            </div>
          </div>

          {/* Pitch Action CTA Card */}
          <div className="bg-[#006c49] p-6 rounded-2xl flex flex-col justify-between text-white shadow-md shadow-emerald-100/50">
            <div className="space-y-1 mb-4">
              <h4 className="font-headline text-base font-bold text-[#6ffbbe]">Pronto para começar?</h4>
              <p className="text-emerald-100 text-xs sm:text-sm font-semibold">Agende uma demonstração gratuita com nossa equipe técnica municipal hoje mesmo.</p>
            </div>
            
            <button 
              onClick={handleTalkToAdvisor}
              className="bg-white hover:bg-emerald-50 text-[#006c49] font-black py-3 px-4 rounded-xl text-xs sm:text-sm w-full transition-all active:scale-95 duration-100 cursor-pointer shadow-xs"
            >
              Falar com um Consultor
            </button>
          </div>

        </div>

      </div>

      {/* Persuasive Bottom Quote */}
      <section className="mt-12 py-8 border-y border-slate-200 text-center space-y-6">
        <blockquote className="font-headline text-base md:text-xl italic text-slate-600 font-medium max-w-4xl mx-auto">
          "O Premia Louveira não é apenas um simples sorteio de cupons; ele se consolidou como uma das ferramentas de faturamento mais eficazes para o comércio de Louveira."
        </blockquote>
        
        <div className="flex items-center justify-center gap-3">
          <img 
            alt="Lojista Mariana" 
            className="w-12 h-12 rounded-full object-cover border-2 border-[#006c49] shadow-xs" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLv6fi_-EFiKuGwI21_yTPB2GK5AlnEFq70zZxHeV8XYSsE78NeQghdoLIp2DJ0xw7u2U5A6pBbfTbi15PC81g5vyRzlK69E9hsrPf6Nu6CT7RSYpfL_4u2PHKNyUWDK4SGh7B1BzznHnUiSDdnFfJO-vlqoHIgO-5-wRr4i8_HOEr0FtQtvHi8GI3vhygv4eos4nzsnAb_QdPhrJ7ZDnRCLeKE7M0Wth1X7Dcua3Ak2tKDVLGVvjFGqLrou"
          />
          <div className="text-left">
            <p className="text-xs sm:text-sm font-bold text-slate-800">Mariana Silva</p>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Moda & Estilo Louveira</p>
          </div>
        </div>
      </section>

    </div>
  );
}
