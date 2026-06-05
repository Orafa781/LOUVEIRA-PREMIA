import React, { useState } from 'react';
import { ArrowLeft, QrCode, Flashlight, Lightbulb, Send, History, CheckCircle, Ticket, Laptop } from 'lucide-react';
import { Receipt } from '../types';

interface ReceiptRegisterProps {
  onBack: () => void;
  onAddReceipt: (merchantName: string, amount: number) => void;
  recentReceipts: Receipt[];
}

export default function ReceiptRegister({ onBack, onAddReceipt, recentReceipts }: ReceiptRegisterProps) {
  const [cnpj, setCnpj] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [value, setValue] = useState('');
  const [flashlightOn, setFlashlightOn] = useState(false);
  
  // success state hooks
  const [isSuccessModal, setIsSuccessModal] = useState(false);
  const [generatedTicket, setGeneratedTicket] = useState('');

  // Auto CNPJ masking helper
  const handleCnpjChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '');
    if (raw.length > 14) raw = raw.slice(0, 14);
    
    // Mask: 00.000.000/0000-00
    let masked = raw;
    if (raw.length > 2) masked = raw.slice(0, 2) + '.' + raw.slice(2);
    if (raw.length > 5) masked = masked.slice(0, 6) + '.' + masked.slice(6);
    if (raw.length > 8) masked = masked.slice(0, 10) + '/' + masked.slice(10);
    if (raw.length > 12) masked = masked.slice(0, 15) + '-' + masked.slice(15);
    
    setCnpj(masked);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cnpj || !purchaseDate || !value) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    const floatValue = parseFloat(value.replace(',', '.'));
    if (isNaN(floatValue) || floatValue <= 0) {
      alert('Por favor, insira um valor válido maior do que R$ 0,00');
      return;
    }

    // Call submit function to store note
    onAddReceipt(cnpj || 'Estabelecimento Local', floatValue);

    // Generate random lucky ticket string #XX-XXXX
    const sector = Math.floor(Math.random() * 90) + 10;
    const serial = Math.floor(Math.random() * 9000) + 1000;
    const ticketStr = `#${sector}-${serial}`;
    setGeneratedTicket(ticketStr);
    setIsSuccessModal(true);

    // Reset manual form fields
    setCnpj('');
    setPurchaseDate('');
    setValue('');
  };

  // Simulate scanning action by instantly parsing mock scan
  const triggerSimulatedScan = () => {
    onAddReceipt('Supermercado Louveira', 184.90);
    setGeneratedTicket('#77-2841');
    setIsSuccessModal(true);
  };

  return (
    <div className="pb-16 px-4 md:px-16 py-6 md:py-8 max-w-[1240px] mx-auto text-slate-800">
      
      {/* Top Header */}
      <section className="flex justify-between items-center mb-8 bg-white border border-emerald-50 p-4 rounded-xl shadow-xs">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-emerald-50 rounded-full transition-colors active:scale-95 duration-100"
          >
            <ArrowLeft className="text-[#006c49]" size={20} />
          </button>
          <h1 className="font-headline text-lg sm:text-xl font-bold text-[#006c49]">
            Cadastrar Nota Fiscal
          </h1>
        </div>
        
        <img 
          alt="Premia Louveira Logo" 
          className="h-10 w-10 object-contain" 
          src="https://lh3.googleusercontent.com/aida/AP1WRLsZG89K8j4tH_Pcv6Y57K9S_R-21LxODLc6orLjUjy_Z86YRoSJm65UDKWLjyPERteziOtbv4djv5QMy5xGzq6T3pGKXM6MQ92zrhLwrCfKGj-IfSfGeTV3uv_KQ-tnOxip0NNVOwHL3_SACW6IDvvzk5y4ADe3TRkMd-8bhSUzbHlcNUDc_7drH7MAvBmJK0hrTRFKJTeZXLClKPz20Fi1W6w3YqPD0Y3Z2mP0eyEb2oD9JkPDbkt_igCL"
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Scanner Viewport */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden relative">
            
            <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="text-[#4059aa]" size={20} />
                <span className="font-bold text-xs uppercase tracking-wider text-slate-500">Scanner de QR Code</span>
              </div>
              
              <button 
                onClick={() => setFlashlightOn(!flashlightOn)}
                className={`p-2 rounded-full hover:bg-slate-100 transition-colors ${flashlightOn ? 'text-amber-500 bg-amber-50' : 'text-slate-500'}`}
                title="Ligar Flash"
              >
                <Flashlight size={18} />
              </button>
            </div>

            {/* Simulated Camera Viewfinder container */}
            <div 
              onClick={triggerSimulatedScan}
              className="aspect-video bg-[#213145] relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              
              {/* Focal frame pulse with animation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 md:w-56 md:h-56 scanner-frame relative transition-transform duration-500 group-hover:scale-105">
                  <div className="scan-line absolute w-full left-0"></div>
                </div>
              </div>

              {/* Instruction overlay */}
              <div className="absolute bottom-6 left-0 w-full text-center">
                <span className="bg-slate-900/85 text-white px-5 py-2.5 rounded-full text-xs font-semibold backdrop-blur-xs select-none shadow-md">
                  Clique na câmera para simular leitura de QR Code
                </span>
              </div>

              {/* simulated camera backdrop shadow */}
              <div className="absolute inset-0 flex items-center justify-center -z-10 bg-slate-900">
                <QrCode size={64} className="text-slate-800" />
              </div>
            </div>

          </div>

          <div className="bg-emerald-50 border border-emerald-150 p-4 rounded-xl flex items-start gap-3">
            <Lightbulb className="text-[#006c49] shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-bold text-sm text-[#00422b]">Dica de Sucesso</p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Garanta que a nota esteja perfeitamente plana e sob um ambiente bem iluminado para que a leitura seja realizada instantaneamente no caixa.
              </p>
            </div>
          </div>
        </section>

        {/* Right Side: Manual Entry Form & Success preview */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Manual Form Entry Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="font-headline text-lg font-bold text-[#0b1c30] mb-6">Entrada Manual</h2>
            
            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">CNPJ do Estabelecimento</label>
                <input 
                  type="text"
                  placeholder="00.000.000/0000-00"
                  value={cnpj}
                  onChange={handleCnpjChange}
                  className="w-full h-11 px-4 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none transition-all text-sm font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Data da Compra</label>
                  <input 
                    type="date"
                    value={purchaseDate}
                    onChange={(e) => setPurchaseDate(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#006c49] focus:ring-2 focus:ring-emerald-500/10 outline-none transition-all text-xs sm:text-sm font-medium"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Valor (R$)</label>
                  <input 
                    type="text"
                    placeholder="0,00"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="w-full h-11 px-4 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none transition-all text-sm font-medium"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 bg-[#006c49] hover:bg-[#005236] text-white font-bold rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer pt-3 duration-100"
              >
                <Send size={16} />
                Enviar Dados
              </button>
            </form>
          </div>

          {/* Success State Preview Module (Visible when isSuccessModal is active) */}
          {isSuccessModal && (
            <div className="animate-in fade-in slide-in-from-bottom-3 duration-500">
              <div className="bg-[#eff4ff] p-6 rounded-2xl shadow-lg border-2 border-emerald-400 relative overflow-hidden text-slate-800">
                
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-400/20 rounded-full blur-xl"></div>
                <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-blue-500/10 rounded-full blur-xl"></div>
                
                <div className="flex flex-col items-center text-center relative z-10">
                  <div className="w-14 h-14 bg-[#10b981] rounded-full flex items-center justify-center mb-4 shadow-md shadow-emerald-250">
                    <CheckCircle className="text-white" size={28} />
                  </div>
                  
                  <h3 className="font-headline text-base font-bold text-[#1d3989]">
                    Nota Fiscal Registrada!
                  </h3>
                  
                  <p className="text-[#006c49] font-bold text-sm mt-1">
                    Você ganhou 1 número da sorte!
                  </p>

                  <div className="mt-4 p-4 bg-white/70 backdrop-blur-md rounded-xl border border-white w-full flex items-center justify-between shadow-xs">
                    <div className="text-left space-y-1">
                      <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-bold">Seu Número</span>
                      <span className="text-lg font-black text-[#4059aa] font-mono leading-none">{generatedTicket}</span>
                    </div>
                    <Ticket className="text-[#e29100]" size={36} />
                  </div>

                  <button 
                    onClick={() => {
                      setIsSuccessModal(false);
                      setGeneratedTicket('');
                    }}
                    className="mt-4 text-xs font-black text-[#006c49] hover:underline"
                  >
                    Registrar outra nota fiscal
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* Scanned Receipts Timeline panel */}
          <div className="bg-slate-100 p-4 rounded-xl border border-slate-200">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <History size={14} className="text-[#006c49]" /> 
              Últimos Registros
            </h4>
            
            <div className="space-y-2">
              {recentReceipts.slice(0, 2).map((receipt) => (
                <div key={receipt.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-150 shadow-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100 text-slate-400">
                      <History size={12} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 truncate">{receipt.merchantName}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{receipt.date}</p>
                    </div>
                  </div>
                  <span className="text-[#006c49] font-black text-xs font-mono shrink-0">+1 Nº</span>
                </div>
              ))}
            </div>
          </div>

        </section>

      </div>

    </div>
  );
}
