import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface HeaderProps {
  onCtaClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onCtaClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md py-3 border-b border-pop-dark' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="bg-pop-dark text-pop-yellow w-10 h-10 border-2 border-pop-dark rounded-full flex items-center justify-center shadow-hard-sm group-hover:rotate-12 transition-transform">
            <Sparkles size={20} fill="currentColor" />
          </div>
          <h1 className="text-xl font-black tracking-tighter-custom text-pop-dark group-hover:text-pop-purple transition-colors">
            NetShop<span className="text-pop-red">Buddy</span>
            <span className="text-pop-green">.</span>
          </h1>
        </div>

        <button 
          onClick={onCtaClick}
          className="hidden md:block bg-white text-pop-dark border-2 border-pop-dark px-6 py-2 rounded-full font-bold text-sm hover:bg-pop-yellow transition-all duration-300 shadow-hard-sm hover:shadow-hard active:translate-y-1 active:shadow-none"
        >
          まずは無料相談
        </button>
      </div>
    </header>
  );
};