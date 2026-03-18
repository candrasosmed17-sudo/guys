
import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, Menu, ChevronRight, User } from 'lucide-react';
import SearchOverlay from './SearchOverlay';

interface HeaderProps {
  onHomeClick: () => void;
  onSearch: (query: string) => void;
  onCategorySelect: (category: string | null) => void;
  activeCategory: string | null;
}

const Header: React.FC<HeaderProps> = ({ onHomeClick, onSearch, onCategorySelect, activeCategory }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const menuItems = [
    { name: 'HOME', value: null },
    { name: 'SHOP', value: 'women' },
    { name: 'PROMOTION', value: 'sale' },
    { name: 'CONTACT', value: 'contact' }
  ];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        {/* Top Info Bar (Black Bar like Coloshop) */}
        <div className="bg-[#1e1e27] text-white py-2 px-6 text-[10px] md:text-[11px] font-bold tracking-widest flex items-center justify-between shadow-sm">
          <div className="flex-1 text-center md:text-left uppercase">FREE SHIPPING ON ALL ORDERS OVER Rp699.000</div>
          <div className="hidden md:flex items-center gap-6 uppercase">
            <button className="hover:text-gray-300">IDR</button>
            <button className="hover:text-gray-300">INDONESIA</button>
            <button className="hover:text-gray-300 flex items-center gap-1">MY ACCOUNT <ChevronRight className="w-3 h-3" /></button>
          </div>
        </div>

        <header className="bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 h-16 md:h-24 flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={onHomeClick}
              className="flex items-center gap-1 group"
            >
              <span className="text-xl md:text-2xl font-black tracking-tight text-[#1e1e27] group-hover:text-[#fe4c50] transition-colors">GELIS</span>
              <span className="text-xl md:text-2xl font-black tracking-tight text-[#fe4c50]">LUX</span>
            </button>
            
            {/* Navigation (Mainly Desktop) */}
            <nav className="hidden lg:flex items-center gap-10 text-[13px] font-bold uppercase tracking-widest text-[#1e1e27]">
              {menuItems.map((item) => (
                <button 
                  key={item.name}
                  onClick={() => onCategorySelect(item.value)}
                  className={`transition-all hover:text-[#fe4c50] ${activeCategory === item.value ? 'text-[#fe4c50]' : ''}`}
                >
                  {item.name}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3 md:gap-6">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-[#1e1e27] hover:text-[#fe4c50] transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              <button className="hidden md:block p-2 text-[#1e1e27] hover:text-[#fe4c50] transition-colors">
                <User className="w-5 h-5" />
              </button>
              <button className="p-2 text-[#1e1e27] hover:text-[#fe4c50] transition-colors relative bg-gray-100 rounded-full w-10 h-10 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#fe4c50] text-white text-[10px] flex items-center justify-center rounded-full font-bold">2</span>
              </button>
              <button className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </header>
      </div>

      <SearchOverlay 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        onCategorySelect={(cat) => {
          onSearch(cat);
          onCategorySelect(cat);
        }}
      />
    </>
  );
};

export default Header;
