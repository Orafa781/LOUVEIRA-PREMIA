import React, { useState, useMemo } from 'react';
import { Search, MapPin, Grid, ShoppingCart, Layers, Award, Tag, Map, Sparkles } from 'lucide-react';
import { Merchant } from '../types';

interface MerchantListProps {
  merchants: Merchant[];
  onRegisterClick: () => void;
}

export default function MerchantList({ merchants, onRegisterClick }: MerchantListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    { id: 'All', label: 'Todos', icon: Layers },
    { id: 'Grocery', label: 'Supermercados', icon: ShoppingCart },
    { id: 'Pharmacy', label: 'Farmácias', icon: Tag },
    { id: 'Restaurant', label: 'Restaurantes', icon: Grid },
    { id: 'Fashion', label: 'Moda', icon: Award },
    { id: 'Electronics', label: 'Eletrônicos', icon: Sparkles },
  ];

  const filteredMerchants = useMemo(() => {
    return merchants.filter(merchant => {
      const matchesSearch = merchant.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || merchant.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [merchants, searchTerm, selectedCategory]);

  return (
    <div className="pb-16 px-4 md:px-16 py-6 md:py-8 max-w-[1240px] mx-auto text-slate-100 animate-in fade-in duration-300">
      
      {/* Search & Filter Section */}
      <section className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Buscar lojas parceiras..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-900/60 border border-white/10 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all font-medium text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] text-sm placeholder:text-slate-500"
          />
        </div>

        {/* Category Chips Custom Scrollbar */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none select-none">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`py-2 px-5 rounded-full font-semibold text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap transition-all active:scale-95 duration-100 cursor-pointer ${
                  isSelected 
                    ? 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)] border border-emerald-400/20' 
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/5'
                }`}
              >
                <IconComponent size={14} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured / Bento Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
        
        {/* Large Featured Card (span 8) */}
        <div className="col-span-12 md:col-span-8 group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-950 to-slate-900 shadow-2xl hover:shadow-[0_0_35px_rgba(16,185,129,0.15)] transition-all">
          <div className="absolute top-4 right-4 z-10">
            <span className="bg-amber-500 text-slate-950 font-black text-xs px-3.5 py-1 rounded-full flex items-center gap-1 shadow-md">
              <Sparkles size={12} className="animate-pulse" />
              Dobro de Pontos
            </span>
          </div>

          <div className="flex flex-col md:flex-row h-full">
            <div className="md:w-1/2 relative min-h-[220px]">
              <img 
                alt="Featured Store" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 border-r border-white/5" 
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida/AP1WRLu1AGl_aSFOI8gw5Zysi5l3pQ7aX-gRsOJzcYByoxeOafRnA4dVwi_T7cAhu75MQvszKBg95y0qwYUj0j-Mt2dQL5kbyZSlOVjMXxeTNZC3vHLOHibQOCpyHDY5sW_kc_ntmCjEcQlQ0A-IbOLz4UChLp0aW8fTWGk3c3dYB-zU4vrgnhM_wAKY-OLVTiHdMfNOajuGMGLWbKYt70v3e7m7EExzS_dK0L2gVeL3B9xKyMpfBp4_NXNgakM"
              />
            </div>
            
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-emerald-450 font-bold text-xs uppercase tracking-wider block">Supermercado Destaque</span>
                <h3 className="font-headline text-lg md:text-xl font-bold text-white">Empório Louveira Central</h3>
                <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed">
                  Os melhores produtos locais com o dobro de chances de faturar prêmios fiscais nesta semana.
                </p>
              </div>
              
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                <span className="flex items-center gap-1 text-slate-400 text-xs font-bold">
                  <MapPin size={14} className="text-emerald-400" /> 
                  0.8km de distância
                </span>
                
                <button 
                  onClick={onRegisterClick}
                  className="bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-emerald-400 transition-colors shadow-[0_4px_12px_rgba(16,185,129,0.2)] active:scale-95 duration-100 cursor-pointer"
                >
                  Registrar Aqui
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Side Feature Map/Local (span 4) */}
        <div className="col-span-12 md:col-span-4 bg-slate-900 border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <h3 className="font-headline text-base md:text-lg font-bold text-emerald-400">Lojas Próximas</h3>
            <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed">
              Encontramos 24 parceiros do Louveira Premiada a menos de 5km da sua localização.
            </p>
          </div>
          
          <div className="mt-8 relative z-10">
            <a 
              href="https://maps.google.com/?q=Louveira,SP"
              target="_blank"
              rel="noreferrer"
              className="w-full bg-white/5 hover:bg-white/10 text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 border border-white/10 shadow-xs transition-colors cursor-pointer"
            >
              <Map size={16} className="text-emerald-450" /> 
              Ver no Mapa de Louveira
            </a>
          </div>
          
          <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        </div>
      </div>

      {/* Store List Grid */}
      <h2 className="font-headline text-lg md:text-xl font-bold text-white mb-6">
        {selectedCategory === 'All' ? 'Todos os Parceiros' : `Lojas Filtradas (${filteredMerchants.length})`}
      </h2>
      
      {filteredMerchants.length === 0 ? (
        <div className="text-center py-12 glass-panel border border-white/10 rounded-xl">
          <p className="text-slate-400 text-sm font-medium">Nenhum estabelecimento encontrado nesta categoria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMerchants.map((merchant) => (
            <div 
              key={merchant.id}
              className="glass-panel border border-white/10 rounded-xl overflow-hidden shadow-2xl hover:border-emerald-500/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)] hover:-translate-y-1 transition-all group cursor-pointer"
            >
              <div className="relative h-44 overflow-hidden border-b border-white/5">
                {merchant.pointsHighlight && (
                  <div className="absolute top-2 right-2 z-10">
                    <span className="bg-[#10b981] text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase shadow-md">
                      {merchant.pointsHighlight}
                    </span>
                  </div>
                )}
                
                <img 
                  alt={merchant.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90" 
                  referrerPolicy="no-referrer"
                  src={merchant.imageUrl}
                />
                
                <span className="absolute bottom-2 left-2 bg-slate-950/80 px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-100 border border-white/10 backdrop-blur-md">
                  {merchant.categoryLabel}
                </span>
              </div>
              
              <div className="p-4 flex flex-col justify-between h-28">
                <h4 className="font-bold text-white text-sm group-hover:text-emerald-450 transition-colors truncate">
                  {merchant.name}
                </h4>
                
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
                  <span className="flex items-center gap-1 text-slate-400 text-xs font-semibold">
                    <MapPin size={13} className="text-emerald-400" /> 
                    {merchant.distance}
                  </span>
                  
                  <span className="text-emerald-400 font-extrabold text-xs">
                    {merchant.isVip ? 'Parceiro VIP' : 'Credenciado'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
