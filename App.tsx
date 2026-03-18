
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { Product, AppRoute } from './types';
import { PRODUCTS } from './constants';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentRoute(AppRoute.PRODUCT);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackHome = () => {
    setCurrentRoute(AppRoute.HOME);
    setSelectedProduct(null);
    setSelectedCategory(null);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (term: string | null) => {
    setCurrentRoute(AppRoute.HOME);
    setSelectedProduct(null);

    const mainCategories = ['men', 'women', 'kids', 'accessories'];
    
    if (!term) {
      setSelectedCategory(null);
      setSearchQuery('');
    } else if (mainCategories.includes(term.toLowerCase())) {
      setSelectedCategory(term);
      setSearchQuery('');
    } else {
      setSelectedCategory(null);
      setSearchQuery(term);
    }
    
    setTimeout(() => {
      const productSection = document.getElementById('product-section');
      if (productSection) {
        productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  const filteredProducts = PRODUCTS.filter(p => {
    const searchLower = searchQuery.toLowerCase();
    const nameLower = p.name.toLowerCase();
    const catLower = p.category.toLowerCase();
    
    const matchesCategory = selectedCategory 
      ? catLower === selectedCategory.toLowerCase() 
      : true;

    const matchesSearch = searchQuery 
      ? (nameLower.includes(searchLower) || catLower.includes(searchLower))
      : true;

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header 
        onHomeClick={handleBackHome} 
        onSearch={handleCategorySelect} 
        onCategorySelect={handleCategorySelect}
        activeCategory={selectedCategory}
      />
      
      <main className="flex-grow pt-24 md:pt-32 pb-12">
        {currentRoute === AppRoute.HOME ? (
          <div className="space-y-20">
            {!selectedCategory && !searchQuery && <Hero onActionClick={handleCategorySelect} />}
            
            <div id="product-section" className="max-w-7xl mx-auto px-6 scroll-mt-32">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e27] uppercase tracking-tight mb-4">
                  {selectedCategory 
                    ? `${selectedCategory} Collection` 
                    : searchQuery 
                      ? `Search: "${searchQuery}"` 
                      : "New Arrivals"}
                </h2>
                <div className="w-20 h-1 bg-[#fe4c50] mx-auto"></div>
              </div>

              <div className="animate-fadeIn">
                <ProductGrid products={filteredProducts} onProductClick={handleProductClick} />
              </div>
            </div>

            {!selectedCategory && !searchQuery && (
              <>
                <FAQ />
                <Testimonials />
              </>
            )}
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-6">
            {selectedProduct && (
              <ProductDetail product={selectedProduct} onBack={() => setCurrentRoute(AppRoute.HOME)} />
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
