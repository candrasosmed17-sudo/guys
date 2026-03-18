
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  topText: string;
  title: string;
  image: string;
  category: string;
}

const SLIDES: Slide[] = [
  {
    topText: "SPRING / SUMMER COLLECTION 2026",
    title: "Koleksi Baru Diskon 30%",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
    category: "Women"
  },
  {
    topText: "ELEGANT DAILY WEAR",
    title: "Bahan Premium & Nyaman",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop",
    category: "Women"
  },
  {
    topText: "KIDS SPECIAL OFFER",
    title: "Lembut & Aman Untuk Anak",
    image: "https://i.pinimg.com/736x/8b/c4/b8/8bc4b8006fd8c2f858af977797784e64.jpg",
    category: "Kids"
  }
];

interface HeroProps {
  onActionClick: (category: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onActionClick }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent(prev => (prev + 1) % SLIDES.length);
  const prev = () => setCurrent(prev => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="relative w-full h-[500px] md:h-[700px] bg-[#f2f2f2] overflow-hidden group">
      {SLIDES.map((slide, index) => (
        <div 
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out flex items-center ${index === current ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'}`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 items-center h-full">
            {/* Left Content */}
            <div className={`space-y-6 md:space-y-8 z-10 transition-all duration-700 delay-300 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <p className="text-xs md:text-sm font-bold tracking-[0.2em] text-gray-500 uppercase">
                {slide.topText}
              </p>
              <h1 className="text-5xl md:text-[84px] font-bold leading-[0.95] text-[#1e1e27] max-w-xl">
                {slide.title}
              </h1>
              <div className="pt-4 md:pt-6">
                <button 
                  onClick={() => onActionClick(slide.category)}
                  className="px-10 py-4 bg-[#fe4c50] text-white font-bold uppercase tracking-widest text-xs hover:bg-[#ff2f33] transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  SHOP NOW
                </button>
              </div>
            </div>

            {/* Right Image (Model) */}
            <div className={`hidden md:block absolute right-0 bottom-0 h-full w-1/2 transition-all duration-1000 delay-100 ${index === current ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#f2f2f2]/20" />
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <button 
        onClick={prev} 
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/50 hover:bg-white text-gray-800 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-sm"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={next} 
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/50 hover:bg-white text-gray-800 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 shadow-sm"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Progress Indicators */}
      <div className="absolute bottom-10 left-12 flex gap-3 z-20">
        {SLIDES.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 transition-all ${i === current ? 'w-12 bg-[#fe4c50]' : 'w-6 bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
