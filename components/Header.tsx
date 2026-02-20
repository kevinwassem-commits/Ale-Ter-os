import React, { useState, useEffect } from 'react';
import { Logo } from './ui/Logo';
import { Link, useLocation } from 'react-router-dom';
import { Search, X, Menu } from 'lucide-react';
import { Product } from '../types';
import { ProductModal } from './ProductModal';

export const Header = ({ products = [] }: { products?: Product[] }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset para compensar o header fixo (aprox 80px)
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Se for o campo de busca, foca nele após rolar
      if (id === 'catalog-search-input') {
        setTimeout(() => {
            element.focus();
        }, 800); // Espera a rolagem terminar
      }
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-[#fdf9f5] border-b border-[#3d3126]/10 ${scrolled ? 'shadow-md py-2' : 'py-4'}`}
    >
      <div className="container mx-auto px-6 relative flex justify-between items-center">
        {/* Logo Left */}
        <div className="flex-shrink-0 z-20">
          <Link to="/" className="hover:opacity-80 transition-opacity block bg-[#e1c9a9] p-1 rounded-sm text-white">
             <Logo className="h-10 w-auto" />
          </Link>
        </div>

        {/* Navigation Center */}
        {isHome && (
          <nav className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 space-x-8">
            {['Produtos', 'Sobre', 'Contato'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={(e) => handleScrollToSection(e, item.toLowerCase())}
                className="text-lg font-normal text-[#594a3c] hover:text-[#e1c9a9] transition-colors cursor-pointer"
              >
                {item}
              </a>
            ))}
          </nav>
        )}

        {/* Right Actions */}
        <div className="flex-shrink-0 z-30 flex items-center gap-2 md:gap-3">
          {/* Expanding Search Bar */}
          <div className="relative flex items-center">
            <div className={`flex items-center bg-white border border-[#e1c9a9]/40 rounded-full transition-all duration-300 overflow-hidden shadow-sm ${isSearchOpen ? 'w-40 sm:w-48 md:w-64 px-3 py-1.5' : 'w-0 px-0 py-0 border-none'}`}>
              <Search size={18} className="text-[#c5a684] flex-shrink-0" />
              <input
                type="text"
                placeholder="Buscar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ml-2 w-full bg-transparent text-sm text-[#3d3126] placeholder-[#8c7b6d] focus:outline-none"
                onBlur={() => {
                  if (!searchQuery) setIsSearchOpen(false);
                }}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="ml-1 text-[#8c7b6d] hover:text-[#3d3126]">
                  <X size={14} />
                </button>
              )}
            </div>
            
            {!isSearchOpen && (
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-[#594a3c] hover:text-[#e1c9a9] transition-colors bg-white/50 rounded-full"
                title="Buscar no site"
              >
                <Search size={22} strokeWidth={1.5} />
              </button>
            )}

            {isSearchOpen && !searchQuery && (
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="ml-2 p-1 text-[#8c7b6d] hover:text-[#3d3126]"
              >
                <X size={18} />
              </button>
            )}
            
            {/* Search Results Dropdown (Compact) */}
            {isSearchOpen && searchQuery.trim() && (
              <div className="absolute top-full right-0 mt-2 w-64 md:w-72 bg-white shadow-2xl rounded-xl border border-[#e1c9a9]/20 overflow-hidden z-[100]">
                <div className="max-h-60 overflow-y-auto p-1">
                  {products
                    .filter(p => 
                      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                      p.description.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map(product => (
                      <div 
                        key={product.id}
                        onClick={() => {
                          setSelectedProduct(product);
                          setIsSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center gap-3 p-2 hover:bg-[#fdf9f5] rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="w-10 h-10 flex-shrink-0 bg-black rounded-md overflow-hidden relative">
                          {product.media && product.media.length > 0 && product.media[0].type === 'video' ? (
                            <video src={product.image} className="w-full h-full object-cover opacity-80" />
                          ) : (
                            <img 
                              src={product.image} 
                              alt={product.name} 
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-serif text-xs font-medium text-[#3d3126] truncate">{product.name}</h4>
                          <p className="text-[10px] text-[#8c7b6d]">{product.price}</p>
                        </div>
                      </div>
                    ))}
                  {products.filter(p => 
                    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    p.description.toLowerCase().includes(searchQuery.toLowerCase())
                  ).length === 0 && (
                    <div className="text-center py-4 text-xs text-[#8c7b6d]">
                      Sem resultados.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Admin Login Icon - Hidden on mobile, shown in menu */}
          <Link 
            to="/login" 
            className="hidden md:flex text-[#594a3c] hover:text-[#e1c9a9] transition-colors p-2 bg-white/50 rounded-full"
            title="Área Administrativa"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Link>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#594a3c] hover:text-[#e1c9a9] transition-colors bg-white/50 rounded-full"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden fixed inset-0 top-[73px] bg-white z-40 transition-transform duration-500 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <nav className="flex flex-col p-8 space-y-6">
          {['Produtos', 'Sobre', 'Contato'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              onClick={(e) => handleScrollToSection(e, item.toLowerCase())}
              className="text-2xl font-serif font-bold text-[#594a3c] hover:text-[#e1c9a9] transition-colors border-b border-[#e1c9a9]/20 pb-4"
            >
              {item}
            </a>
          ))}
          <Link 
            to="/login" 
            className="text-2xl font-serif font-bold text-[#594a3c] hover:text-[#e1c9a9] transition-colors border-b border-[#e1c9a9]/20 pb-4 flex items-center gap-3"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Área Administrativa
          </Link>
        </nav>
      </div>

      {/* Product Modal for Search Results */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </header>
  );
};