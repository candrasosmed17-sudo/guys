
import React, { useState } from 'react';
import { Search, X, Globe, ChevronRight } from 'lucide-react';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onCategorySelect: (cat: string) => void;
}

const SEARCH_CATEGORIES = {
  'WANITA': [
    { name: 'Dress & Jumpsuit', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=100&auto=format&fit=crop' },
    { name: 'Atasan & Blouse', img: 'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?q=80&w=100&auto=format&fit=crop' },
    { name: 'Bawahan & Rok', img: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=100&auto=format&fit=crop' },
    { name: 'Pakaian Dalam', img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=100&auto=format&fit=crop' },
    { name: 'Aksesori', img: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=100&auto=format&fit=crop' },
    { name: 'Koleksi Peony', img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=100&auto=format&fit=crop' },
  ],
  'PRIA': [
    { name: 'Kaos & Polo', img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=100&auto=format&fit=crop' },
    { name: 'Kemeja', img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=100&auto=format&fit=crop' },
    { name: 'Celana Panjang', img: 'https://images.unsplash.com/photo-1624371414361-e6e8ea762452?q=80&w=100&auto=format&fit=crop' },
    { name: 'Jaket & Luaran', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=100&auto=format&fit=crop' },
  ],
  'ANAK': [
    { name: 'Baju Tidur', img: 'https://i.ibb.co.com/7tFX2BW8/782b9dee597c7eca0b9172ace16fe4c9.jpg' },
    { name: 'Setelan Kasual', img: 'https://images.unsplash.com/photo-1519233182831-0941209b0b92?q=80&w=100&auto=format&fit=crop' },
    { name: 'Bayi (0-2th)', img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=100&auto=format&fit=crop' },
  ]
};

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose, onCategorySelect }) => {
  const [activeTab, setActiveTab] = useState<'WANITA' | 'PRIA' | 'ANAK'>('PRIA');
  const [inputValue, setInputValue] = useState('');

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      onCategorySelect(inputValue);
      onClose();
    }
  };

  const handleItemClick = (name: string) => {
    onCategorySelect(name);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white animate-fadeIn overflow-y-auto">
      {/* Top Banner (Updated to Pink Gradient) */}
      <div className="bg-gradient-to-r from-pink-500 to-rose-400 text-white py-2.5 px-4 text-center text-[10px] md:text-xs font-bold tracking-widest flex items-center justify-between shadow-sm">
        <div className="flex-1 uppercase tracking-tighter md:tracking-widest">Aparel Terbaru: Koleksi Eksklusif Spring/Summer 2026 Kini Tersedia</div>
        <ChevronRight className="w-4 h-4 opacity-70" />
      </div>

      {/* Header Search Area */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-1 md:gap-2">
            <div className="flex flex-col cursor-pointer" onClick={() => {onClose(); window.scrollTo(0,0);}}>
               <span className="text-xl md:text-2xl font-serif font-black tracking-tighter leading-none">GELIS</span>
               <span className="text-xl md:text-2xl font-serif font-black tracking-tighter leading-none">LUX</span>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-400">
              {(['WANITA', 'PRIA', 'ANAK'] as const).map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-1 transition-all border-b-2 ${activeTab === tab ? 'text-black border-black' : 'border-transparent hover:text-gray-600'}`}
                >
                  {tab}
                </button>
              ))}
              <button className="hover:text-gray-600 transition-colors">BAYI</button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase">
              <Globe className="w-4 h-4" /> ID-ID
            </button>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="w-6 h-6 text-gray-900" />
            </button>
          </div>
        </div>

        {/* Mobile Tabs */}
        <div className="flex md:hidden justify-around border-b border-gray-100 mb-6">
           {(['WANITA', 'PRIA', 'ANAK'] as const).map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-bold transition-all border-b-2 ${activeTab === tab ? 'text-black border-black' : 'text-gray-400 border-transparent'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative mb-12 max-w-4xl mx-auto">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          <input 
            autoFocus
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Apa yang Anda cari? (Contoh: Baju Tidur)"
            className="w-full pl-16 pr-6 py-4 bg-white border border-gray-200 rounded-full text-lg outline-none focus:border-gray-900 transition-all shadow-sm placeholder:text-gray-300"
          />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10 max-w-6xl mx-auto pb-20">
          {SEARCH_CATEGORIES[activeTab].map((item, idx) => (
            <button 
              key={idx}
              onClick={() => handleItemClick(item.name)}
              className="group flex items-center gap-4 text-left hover:bg-gray-50 p-2 rounded-xl transition-all"
            >
              <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-gray-100 bg-gray-50">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-sm font-bold text-gray-700 group-hover:text-black tracking-tight uppercase">
                {item.name}
              </span>
            </button>
          ))}
          
          {/* Static Blocks */}
          <button 
            onClick={() => handleItemClick('Peony')}
            className="flex items-center gap-4 p-2 hover:bg-gray-50 rounded-xl transition-all group"
          >
             <div className="w-16 h-16 bg-gray-900 rounded-lg flex items-center justify-center text-[8px] font-black uppercase tracking-tighter text-center px-1 text-white group-hover:bg-black">Special Collab</div>
             <span className="text-sm font-bold text-gray-700 uppercase group-hover:text-black">Gelis x Peony</span>
          </button>
          <button 
            onClick={() => handleItemClick('Cotton')}
            className="flex items-center gap-4 p-2 hover:bg-gray-50 rounded-xl transition-all group"
          >
             <div className="w-16 h-16 bg-pink-100 rounded-lg flex items-center justify-center text-[8px] font-black uppercase tracking-tighter text-center px-1 text-pink-600 group-hover:bg-pink-200">Linen Series</div>
             <span className="text-sm font-bold text-gray-700 uppercase group-hover:text-black">Premium Fabric</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
