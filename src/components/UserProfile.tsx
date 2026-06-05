import React from 'react';
import { User, Bell, Lock, FileText, Shield, LogOut, ChevronRight, CheckCircle, Gift } from 'lucide-react';
import { UserState } from '../types';

interface UserProfileProps {
  user: UserState;
  onLogout: () => void;
  onHelpItemClick: (topicId: string) => void;
}

export default function UserProfile({ user, onLogout, onHelpItemClick }: UserProfileProps) {
  return (
    <div className="pb-16 px-4 md:px-16 py-6 md:py-8 max-w-[1240px] mx-auto text-slate-800 animate-in fade-in duration-300">
      
      {/* Profile Header Bento Style */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        
        {/* User Card (span 8) */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200 flex flex-col md:flex-row items-center gap-6">
          <div className="relative">
            <img 
              alt="João Silva profile" 
              className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-emerald-400 object-cover shadow-md" 
              src="https://lh3.googleusercontent.com/aida/AP1WRLuMsh6YDmzgAlVzVm44vKdojXlCXyVzD94aJz3saqgD7RLvhEK0htC8HH2NqHmX0rALFolrRGEVUaUk8R5kfYJxbQnnllGFThhapExWT2ob0dz2GHG3C9GV2uLZ1PVYssq9wyinehhGzTP_F9LkVqW6L03JmVDOUM_ymHNVB2VN6vepsY1YEolZXIIPIHLw4G2J7RJGECngUt0Jrbm2orScZasre9-gR7-2vCLbSDAiUYuSYjtL20Ae6WgP"
            />
            {/* Camera trigger indicator badge */}
            <span className="absolute bottom-0 right-0 bg-[#006c49] text-white p-2 rounded-full shadow-md cursor-pointer hover:scale-105 active:scale-95 duration-100">
              <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </span>
          </div>

          <div className="text-center md:text-left space-y-1">
            <h1 className="font-headline text-lg md:text-xl font-bold text-[#0b1c30]">{user.name}</h1>
            <p className="text-[#3c4a42] text-sm font-medium">{user.email}</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
              <span className="bg-emerald-50 text-[#006c49] px-3.5 py-1 rounded-full text-xs font-bold font-sans flex items-center gap-1">
                <CheckCircle size={13} className="text-[#006c49] fill-emerald-50" />
                Conta Verificada
              </span>
              <span className="bg-blue-50 text-[#1d3989] px-3.5 py-1 rounded-full text-xs font-bold font-sans">
                {user.ticketsCount} Números da Sorte
              </span>
            </div>
          </div>
        </div>

        {/* Stats Card (Bento Side - span 4) */}
        <div className="lg:col-span-4 bg-[#213145] text-white p-6 rounded-2xl shadow-sm border border-slate-700 flex flex-col justify-between">
          <div>
            <h2 className="text-[#6ffbbe] text-[10px] uppercase font-bold tracking-widest leading-none mb-1">Meu Saldo Acumulado</h2>
            <p className="font-headline text-3xl font-black">{user.points} <span className="text-xs text-slate-300 font-medium">pontos</span></p>
          </div>
          
          <button 
            onClick={() => alert(`Resgatando prêmios do catálogo oficial com seus ${user.points} pontos!`)}
            className="mt-6 w-full bg-[#10b981] hover:bg-[#0e9f6e] text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 hover:shadow-md active:scale-95 transition-all duration-100 cursor-pointer"
          >
            <Gift size={16} />
            Resgatar Prêmios
          </button>
        </div>

      </section>

      {/* Settings list */}
      <section className="max-w-3xl mx-auto space-y-8">
        
        {/* Account config card */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-3">Configurações da Conta</h3>
          
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            {/* Edit Profile */}
            <button 
              onClick={() => alert('Abrir janela de edição de perfil')}
              className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#006c49] flex items-center justify-center border border-emerald-100">
                  <User size={18} />
                </div>
                <span className="font-bold text-slate-700 text-sm">Editar Nome e CPF</span>
              </div>
              <ChevronRight className="text-slate-400 group-hover:translate-x-1 transition-transform" size={16} />
            </button>
            <div className="border-t border-slate-100"></div>

            {/* Notification Preferences */}
            <button 
              onClick={() => alert('Abrir preferências de notificações')}
              className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#006c49] flex items-center justify-center border border-emerald-100">
                  <Bell size={18} />
                </div>
                <span className="font-bold text-slate-700 text-sm">Preferências de Notificação</span>
              </div>
              <ChevronRight className="text-slate-400 group-hover:translate-x-1 transition-transform" size={16} />
            </button>
            <div className="border-t border-slate-100"></div>

            {/* Change Password */}
            <button 
              onClick={() => alert('Abrir formulário de alteração de senha de segurança')}
              className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#006c49] flex items-center justify-center border border-emerald-100">
                  <Lock size={18} />
                </div>
                <span className="font-bold text-slate-700 text-sm">Alterar Senha de Acesso</span>
              </div>
              <ChevronRight className="text-slate-400 group-hover:translate-x-1 transition-transform" size={16} />
            </button>
          </div>
        </div>

        {/* Legal e Suporte card */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-3">Legal e Regulamento</h3>
          
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            {/* Terms of Use */}
            <button 
              onClick={() => onHelpItemClick('regulamento')}
              className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#006c49] flex items-center justify-center border border-blue-50">
                  <FileText size={18} />
                </div>
                <span className="font-bold text-slate-700 text-sm">Regulamento Geral do Sorteio</span>
              </div>
              <ChevronRight className="text-slate-400 group-hover:translate-x-1 transition-transform" size={16} />
            </button>
            <div className="border-t border-slate-100"></div>

            {/* Privacy Policy */}
            <button 
              onClick={() => alert('Exibir política de privacidade LGPD')}
              className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#006c49] flex items-center justify-center border border-blue-50">
                  <Shield size={18} />
                </div>
                <span className="font-bold text-slate-700 text-sm">Política de Privacidade</span>
              </div>
              <ChevronRight className="text-slate-400 group-hover:translate-x-1 transition-transform" size={16} />
            </button>
          </div>
        </div>

        {/* Logout Trigger button */}
        <button 
          onClick={onLogout}
          className="w-full p-4 rounded-xl border border-red-200 bg-red-50/50 hover:bg-red-50 transition-colors flex items-center justify-center gap-3 text-red-600 font-extrabold cursor-pointer active:scale-95 duration-100 block"
        >
          <LogOut size={18} />
          <span>Sair da Conta</span>
        </button>

        {/* Meta Footer */}
        <div className="text-center pt-8 pb-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Louveira Premiada v2.4.0</p>
          <p className="text-[10px] text-slate-450 mt-1">Sua segurança e confiabilidade fiscal são nossa prioridade.</p>
        </div>

      </section>

    </div>
  );
}
