import React from 'react';
import { Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-pop-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-white text-pop-dark w-10 h-10 border-2 border-transparent rounded-full flex items-center justify-center">
                <Sparkles size={20} fill="currentColor" className="text-pop-yellow" />
              </div>
              <h2 className="text-2xl font-black tracking-tighter-custom">
                NetShop<span className="text-pop-red">Buddy</span>
                <span className="text-pop-green">.</span>
              </h2>
            </div>
            <p className="text-sm text-gray-400 font-bold max-w-xs leading-relaxed">
              ひとりじゃない、<br/>
              はじめてのネットショップ運営。<br/>
              Buddyと一緒に、ワクワクするお店を作ろう。
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16 text-sm font-bold text-gray-300">
            <div className="flex flex-col gap-4">
              <span className="text-white text-xs font-black uppercase tracking-widest mb-1 border-b-2 border-pop-purple pb-1 inline-block w-fit">Service</span>
              <a href="#" className="hover:text-pop-yellow transition-colors">About</a>
              <a href="#" className="hover:text-pop-yellow transition-colors">Plans</a>
              <a href="#" className="hover:text-pop-yellow transition-colors">Works</a>
            </div>
            <div className="flex flex-col gap-4">
               <span className="text-white text-xs font-black uppercase tracking-widest mb-1 border-b-2 border-pop-green pb-1 inline-block w-fit">Legal</span>
              <a href="#" className="hover:text-pop-yellow transition-colors">利用規約</a>
              <a href="#" className="hover:text-pop-yellow transition-colors">特商法表記</a>
              <a href="#" className="hover:text-pop-yellow transition-colors">Privacy</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-gray-500">
          <p>&copy; {new Date().getFullYear()} Net Shop Buddy.</p>
          <p className="flex items-center gap-1">
            Designed with <span className="text-pop-red">♥</span> in Tokyo
          </p>
        </div>
      </div>
    </footer>
  );
};