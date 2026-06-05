import React, { useState } from 'react';
import { User, Mail, ShieldCheck, ArrowRight, UserCheck, CheckCircle } from 'lucide-react';
import { UserState } from '../types';

interface LoginModalProps {
  onLoginSuccess: (user: UserState) => void;
  onClose: () => void;
}

export default function LoginModal({ onLoginSuccess, onClose }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  
  // Login form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Register states
  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '');
    if (raw.length > 11) raw = raw.slice(0, 11);
    
    // Mask: 000.000.000-00
    let masked = raw;
    if (raw.length > 3) masked = raw.slice(0, 3) + '.' + raw.slice(3);
    if (raw.length > 6) masked = masked.slice(0, 7) + '.' + masked.slice(7);
    if (raw.length > 9) masked = masked.slice(0, 11) + '-' + masked.slice(11);
    
    setCpf(masked);
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Log in with simulated credentials
    onLoginSuccess({
      isLoggedIn: true,
      name: name || 'João Silva',
      email: email || 'joao.silva@email.com',
      points: 1250,
      ticketsCount: 12,
      scannedCount: 4
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !cpf || !regEmail || !regPassword) {
      alert('Favor preencher todos os campos!');
      return;
    }

    onLoginSuccess({
      isLoggedIn: true,
      name: name,
      email: regEmail,
      points: 50, // welcome points
      ticketsCount: 0,
      scannedCount: 0
    });
  };

  const loginAsJoão = () => {
    onLoginSuccess({
      isLoggedIn: true,
      name: 'João Silva',
      email: 'joao.silva@email.com',
      points: 1250,
      ticketsCount: 12,
      scannedCount: 4
    });
  };

  const loginAsMariana = () => {
    onLoginSuccess({
      isLoggedIn: true,
      name: 'Mariana Silva',
      email: 'mariana.silva@comercio.sp.gov.br',
      points: 450,
      ticketsCount: 5,
      scannedCount: 2
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={onClose} />
      
      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-105">
        
        {/* Header Block with Logo */}
        <div className="bg-[#006c49] text-white p-6 text-center space-y-3 relative">
          <img 
            alt="Logo Premia Louveira" 
            className="w-12 h-12 mx-auto brightness-0 invert" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLsZG89K8j4tH_Pcv6Y57K9S_R-21LxODLc6orLjUjy_Z86YRoSJm65UDKWLjyPERteziOtbv4djv5QMy5xGzq6T3pGKXM6MQ92zrhLwrCfKGj-IfSfGeTV3uv_KQ-tnOxip0NNVOwHL3_SACW6IDvvzk5y4ADe3TRkMd-8bhSUzbHlcNUDc_7drH7MAvBmJK0hrTRFKJTeZXLClKPz20Fi1W6w3YqPD0Y3Z2mP0eyEb2oD9JkPDbkt_igCL" 
          />
          <h2 className="font-headline text-lg font-extrabold leading-none">Acesse o Premia Louveira</h2>
          <p className="text-emerald-100 text-xs font-semibold">Insira seus dados cadastrados para gerenciar cupons</p>
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/75 hover:text-white text-sm"
          >
            ✕
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-100 text-sm font-bold bg-slate-50/50">
          <button 
            onClick={() => setActiveTab('LOGIN')}
            className={`flex-1 py-3 text-center border-b-2 transition-colors ${activeTab === 'LOGIN' ? 'text-[#006c49] border-[#006c49]' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
          >
            Acessar Conta
          </button>
          <button 
            onClick={() => setActiveTab('REGISTER')}
            className={`flex-1 py-3 text-center border-b-2 transition-colors ${activeTab === 'REGISTER' ? 'text-[#006c49] border-[#006c49]' : 'text-slate-400 border-transparent hover:text-slate-600'}`}
          >
            Novo Cadastro
          </button>
        </div>

        <div className="p-6">
          
          {activeTab === 'LOGIN' ? (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">E-mail Cadastrado</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="email" 
                    placeholder="exemplo@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 pl-10 pr-4 rounded-lg bg-slate-50 border border-slate-205 focus:bg-white focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none text-sm font-medium transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Sua Senha</label>
                  <a href="#forgot" className="text-xs text-[#006c49] font-bold hover:underline">Esqueci a senha</a>
                </div>
                <div className="relative">
                  <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-11 pl-10 pr-4 rounded-lg bg-slate-50 border border-slate-205 focus:bg-white focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none text-sm font-medium transition-all"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-[#006c49] hover:bg-[#005236] text-white font-bold rounded-xl transition-all shadow-md active:scale-95 duration-100 flex items-center justify-center gap-1 cursor-pointer pt-3"
              >
                <span>Acessar</span>
                <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Nome Completo</label>
                <input 
                  type="text" 
                  placeholder="Nome do cidadão"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-4 rounded-lg bg-slate-50 border border-slate-205 focus:bg-white focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none text-sm font-medium transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">CPF do Titular</label>
                <input 
                  type="text" 
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={handleCpfChange}
                  className="w-full h-11 px-4 rounded-lg bg-slate-50 border border-slate-205 focus:bg-white focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none text-sm font-medium transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">E-mail de Contato</label>
                <input 
                  type="email" 
                  placeholder="Seu e-mail preferido"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full h-11 px-4 rounded-lg bg-slate-50 border border-slate-205 focus:bg-white focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none text-sm font-medium transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Crie uma Senha</label>
                <input 
                  type="password" 
                  placeholder="Min 6 caracteres"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full h-11 px-4 rounded-lg bg-slate-50 border border-slate-205 focus:bg-white focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] outline-none text-sm font-medium transition-all"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-[#006c49] hover:bg-[#005236] text-white font-bold rounded-xl transition-all shadow-md active:scale-95 duration-100 flex items-center justify-center gap-1 cursor-pointer pt-3"
              >
                <span>Cadastrar Minha Conta</span>
                <CheckCircle size={16} />
              </button>
            </form>
          )}

          {/* Quick Access/Demo Helper Row */}
          <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
            <span className="block text-[10px] text-center uppercase tracking-widest text-slate-400 font-extrabold">Acesso Rápido para Testes</span>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={loginAsJoão}
                className="flex items-center justify-center gap-1.5 p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-150 text-[#006c49] text-xs font-bold transition-colors cursor-pointer"
              >
                <UserCheck size={14} />
                João (Consumidor)
              </button>
              
              <button 
                onClick={loginAsMariana}
                className="flex items-center justify-center gap-1.5 p-2 rounded-lg bg-blue-50 hover:bg-blue-100/70 border border-blue-150 text-[#1d3989] text-xs font-bold transition-colors cursor-pointer"
              >
                <UserCheck size={14} />
                Mariana (Lojista)
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
