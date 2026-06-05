import React, { useState } from 'react';
import { Menu, Home, Store, QrCode, Ticket, User, LogOut, Bell, Info } from 'lucide-react';
import { UserState } from '../types';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserState;
  onLogout: () => void;
  onLogin: () => void;
}

export default function Navigation({ activeTab, setActiveTab, user, onLogout, onLogin }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'home', label: 'Início', icon: Home },
    { id: 'merchant-list', label: 'Lojas', icon: Store },
    { id: 'register', label: 'Registrar', icon: QrCode, highlight: true },
    { id: 'tickets', label: 'Prêmios', icon: Ticket },
    { id: 'profile', label: 'Perfil', icon: User },
  ];

  return (
    <>
      {/* TopAppBar */}
      <header className="bg-slate-950/65 backdrop-blur-xl border-b border-white/5 shadow-2xl sticky top-0 z-50 transition-all">
        <div className="flex justify-between items-center w-full px-4 md:px-16 h-16 md:h-20 max-w-[1240px] mx-auto">
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-emerald-400 p-1.5 hover:bg-white/5 rounded-full transition-colors focus:outline-none"
            >
              <Menu size={24} />
            </button>
            
            <div className="flex items-center gap-2 cursor-pointer animate-fade-in" onClick={() => setActiveTab('home')}>
              <img 
                alt="Logo Premia Louveira" 
                className="w-8 h-8 md:w-10 md:h-10 object-contain hover:rotate-3 transition-transform drop-shadow-[0_0_10px_rgba(16,185,129,0.4)]" 
                src="https://lh3.googleusercontent.com/aida/AP1WRLsZG89K8j4tH_Pcv6Y57K9S_R-21LxODLc6orLjUjy_Z86YRoSJm65UDKWLjyPERteziOtbv4djv5QMy5xGzq6T3pGKXM6MQ92zrhLwrCfKGj-IfSfGeTV3uv_KQ-tnOxip0NNVOwHL3_SACW6IDvvzk5y4ADe3TRkMd-8bhSUzbHlcNUDc_7drH7MAvBmJK0hrTRFKJTeZXLClKPz20Fi1W6w3YqPD0Y3Z2mP0eyEb2oD9JkPDbkt_igCL"
              />
              <span className="font-headline text-lg md:text-xl font-bold tracking-tight text-white hover:text-emerald-400 duration-200">
                Premia Louveira
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex gap-1 lg:gap-3 items-center">
            <button 
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 border ${
                activeTab === 'home' || activeTab === 'dashboard' 
                  ? 'text-white bg-white/10 border-white/15 font-bold shadow-[0_0_15px_rgba(255,255,255,0.05)]' 
                  : 'text-slate-400 border-transparent hover:text-white hover:bg-white/5'
              }`}
            >
              Início
            </button>
            <button 
              onClick={() => setActiveTab('merchant-list')}
              className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 border ${
                activeTab === 'merchant-list' 
                  ? 'text-white bg-white/10 border-white/15 font-bold shadow-[0_0_15px_rgba(255,255,255,0.05)]' 
                  : 'text-slate-400 border-transparent hover:text-white hover:bg-white/5'
              }`}
            >
              Lojas Parceiras
            </button>
            <button 
              onClick={() => setActiveTab('merchant-support')}
              className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 border ${
                activeTab === 'merchant-support' 
                  ? 'text-white bg-white/10 border-white/15 font-bold shadow-[0_0_15px_rgba(255,255,255,0.05)]' 
                  : 'text-slate-400 border-transparent hover:text-white hover:bg-white/5'
              }`}
            >
              Vantagens Lojista
            </button>
            <button 
              onClick={() => setActiveTab('help-center')}
              className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 border ${
                activeTab === 'help-center' 
                  ? 'text-white bg-white/10 border-white/15 font-bold shadow-[0_0_15px_rgba(255,255,255,0.05)]' 
                  : 'text-slate-400 border-transparent hover:text-white hover:bg-white/5'
              }`}
            >
              Como Funciona
            </button>
          </nav>

          {/* Profile controls */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col text-right">
              {user.isLoggedIn ? (
                <>
                  <span className="text-sm font-semibold text-slate-100">{user.name}</span>
                  <span className="text-xs text-slate-400">Louveira, SP</span>
                </>
              ) : (
                <button 
                  onClick={onLogin}
                  className="text-xs font-bold text-emerald-400 hover:text-emerald-300 hover:underline transition-all"
                >
                  Entrar / Cadastrar
                </button>
              )}
            </div>
            
            <div 
              onClick={() => user.isLoggedIn ? setActiveTab('profile') : onLogin()}
              className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center overflow-hidden border-2 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.2)] active:scale-95 duration-100 cursor-pointer"
            >
              {user.isLoggedIn ? (
                <img 
                  alt="User Profile" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida/AP1WRLuMsh6YDmzgAlVzVm44vKdojXlCXyVzD94aJz3saqgD7RLvhEK0htC8HH2NqHmX0rALFolrRGEVUaUk8R5kfYJxbQnnllGFThhapExWT2ob0dz2GHG3C9GV2uLZ1PVYssq9wyinehhGzTP_F9LkVqW6L03JmVDOUM_ymHNVB2VN6vepsY1YEolZXIIPIHLw4G2J7RJGECngUt0Jrbm2orScZasre9-gR7-2vCLbSDAiUYuSYjtL20Ae6WgP" 
                />
              ) : (
                <User className="text-emerald-400" size={20} />
              )}
            </div>
          </div>

        </div>
      </header>

      {/* Mobile Drawer (from Left) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          
          <aside className="relative flex flex-col w-72 max-w-sm h-full bg-slate-950/95 border-r border-white/5 backdrop-blur-2xl shadow-2xl p-6 overflow-y-auto animate-in duration-300 slide-in-from-left">
            <div className="flex items-center gap-3 mb-8">
              <img 
                alt="Premia Louveira Logo" 
                className="w-10 h-10 object-contain drop-shadow-[0_0_10px_rgba(16,185,129,0.3)]" 
                src="https://lh3.googleusercontent.com/aida/AP1WRLsZG89K8j4tH_Pcv6Y57K9S_R-21LxODLc6orLjUjy_Z86YRoSJm65UDKWLjyPERteziOtbv4djv5QMy5xGzq6T3pGKXM6MQ92zrhLwrCfKGj-IfSfGeTV3uv_KQ-tnOxip0NNVOwHL3_SACW6IDvvzk5y4ADe3TRkMd-8bhSUzbHlcNUDc_7drH7MAvBmJK0hrTRFKJTeZXLClKPz20Fi1W6w3YqPD0Y3Z2mP0eyEb2oD9JkPDbkt_igCL"
              />
              <span className="text-white font-headline text-lg font-bold">Premia Louveira</span>
            </div>

            <div className="flex flex-col gap-1.5 w-full flex-grow">
              <button 
                onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
                className={`p-3 flex items-center gap-3 rounded-lg text-left text-sm font-medium transition-all border ${
                  activeTab === 'home' || activeTab === 'dashboard' 
                    ? 'bg-white/10 text-emerald-400 border-white/10 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white border-transparent'
                }`}
              >
                <Home size={18} />
                <span>Início / Dashboard</span>
              </button>

              <button 
                onClick={() => { setActiveTab('merchant-list'); setMobileMenuOpen(false); }}
                className={`p-3 flex items-center gap-3 rounded-lg text-left text-sm font-medium transition-all border ${
                  activeTab === 'merchant-list' 
                    ? 'bg-white/10 text-emerald-400 border-white/10 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white border-transparent'
                }`}
              >
                <Store size={18} />
                <span>Lojas Parceiras</span>
              </button>

              <button 
                onClick={() => { setActiveTab('register'); setMobileMenuOpen(false); }}
                className={`p-3 flex items-center gap-3 rounded-lg text-left text-sm font-medium transition-all border ${
                  activeTab === 'register' 
                    ? 'bg-white/10 text-emerald-400 border-white/10 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white border-transparent'
                }`}
              >
                <QrCode size={18} />
                <span>Registrar Nota Fiscal</span>
              </button>

              <button 
                onClick={() => { setActiveTab('tickets'); setMobileMenuOpen(false); }}
                className={`p-3 flex items-center gap-3 rounded-lg text-left text-sm font-medium transition-all border ${
                  activeTab === 'tickets' 
                    ? 'bg-white/10 text-emerald-400 border-white/10 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white border-transparent'
                }`}
              >
                <Ticket size={18} />
                <span>Meus Bilhetes</span>
              </button>

              <button 
                onClick={() => { setActiveTab('merchant-support'); setMobileMenuOpen(false); }}
                className={`p-3 flex items-center gap-3 rounded-lg text-left text-sm font-medium transition-all border ${
                  activeTab === 'merchant-support' 
                    ? 'bg-white/10 text-emerald-400 border-white/10 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white border-transparent'
                }`}
              >
                <Store size={18} />
                <span>Vantagens Lojistas</span>
              </button>

              <button 
                onClick={() => { setActiveTab('help-center'); setMobileMenuOpen(false); }}
                className={`p-3 flex items-center gap-3 rounded-lg text-left text-sm font-medium transition-all border ${
                  activeTab === 'help-center' 
                    ? 'bg-white/10 text-emerald-400 border-white/10 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white border-transparent'
                }`}
              >
                <Info size={18} />
                <span>Central de Ajuda</span>
              </button>

              <hr className="my-4 border-white/5" />

              <button 
                onClick={() => { setActiveTab('profile'); setMobileMenuOpen(false); }}
                className={`p-3 flex items-center gap-3 rounded-lg text-left text-sm font-medium transition-all border ${
                  activeTab === 'profile' 
                    ? 'bg-white/10 text-emerald-400 border-white/10 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white border-transparent'
                }`}
              >
                <User size={18} />
                <span>Perfil</span>
              </button>

              {user.isLoggedIn ? (
                <button 
                  onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                  className="p-3 mt-auto flex items-center gap-3 rounded-lg text-left text-sm font-medium text-red-400 hover:bg-red-500/10"
                >
                  <LogOut size={18} />
                  <span>Sair da Conta</span>
                </button>
              ) : (
                <button 
                  onClick={() => { onLogin(); setMobileMenuOpen(false); }}
                  className="p-3 mt-auto flex items-center gap-3 rounded-lg text-left text-sm font-semibold text-emerald-400 hover:bg-emerald-500/10"
                >
                  <User size={18} />
                  <span>Entrar / Cadastrar</span>
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Floating Action Button (FAB) - Scan Contextual for Mobile */}
      {user.isLoggedIn && activeTab !== 'register' && (
        <button 
          onClick={() => setActiveTab('register')}
          className="fixed bottom-24 right-6 md:hidden w-16 h-16 bg-emerald-500 text-white rounded-full shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:bg-emerald-400 flex items-center justify-center z-40 active:scale-90 transition-all pointer-events-auto"
        >
          <QrCode size={28} className="animate-pulse" />
          <div className="absolute inset-0 rounded-full animate-ping bg-emerald-400 opacity-25 pointer-events-none"></div>
        </button>
      )}

      {/* Bottom NavBar (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center py-2 bg-slate-950/90 border-t border-white/5 backdrop-blur-xl shadow-2xl rounded-t-xl md:hidden">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            activeTab === 'home' || activeTab === 'dashboard' 
              ? 'text-emerald-400 scale-105 font-bold' 
              : 'text-slate-400'
          }`}
        >
          <Home size={20} />
          <span className="text-[10px] mt-0.5">Início</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('merchant-list')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            activeTab === 'merchant-list' ? 'text-emerald-400 scale-105 font-bold' : 'text-slate-400'
          }`}
        >
          <Store size={20} />
          <span className="text-[10px] mt-0.5">Lojas</span>
        </button>
        
        {/* Central Scan action context */}
        <button 
          onClick={() => {
            if (!user.isLoggedIn) {
              onLogin();
            } else {
              setActiveTab('register');
            }
          }}
          className="relative -top-3 flex flex-col items-center justify-center bg-emerald-500 text-white w-14 h-14 rounded-full shadow-[0_5px_15px_rgba(16,185,129,0.4)] active:scale-90 transition-transform"
        >
          <QrCode size={24} />
        </button>
        
        <button 
          aria-label="Minhas Notas e Bilhetes"
          onClick={() => {
            if (!user.isLoggedIn) {
              onLogin();
            } else {
              setActiveTab('tickets');
            }
          }}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            activeTab === 'tickets' ? 'text-emerald-400 scale-105 font-bold' : 'text-slate-400'
          }`}
        >
          <Ticket size={20} />
          <span className="text-[10px] mt-0.5">Prêmios</span>
        </button>

        <button 
          onClick={() => {
            if (!user.isLoggedIn) {
              onLogin();
            } else {
              setActiveTab('profile');
            }
          }}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            activeTab === 'profile' ? 'text-emerald-400 scale-105 font-bold' : 'text-slate-400'
          }`}
        >
          <User size={20} />
          <span className="text-[10px] mt-0.5">Perfil</span>
        </button>
      </nav>
    </>
  );
}
