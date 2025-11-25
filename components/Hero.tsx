import React from 'react';
import { ArrowRight, Star, Heart, Zap } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="pt-32 pb-24 md:pt-48 md:pb-40 px-6 relative overflow-hidden">
      
      {/* Decorative Stickers */}
      <div className="absolute top-24 right-[15%] text-pop-yellow animate-float-delayed z-0 opacity-80 rotate-12">
        <Star size={64} fill="currentColor" strokeWidth={2} className="drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]" />
      </div>
      <div className="absolute bottom-32 left-[8%] text-pop-red animate-float z-0 opacity-80 -rotate-12">
        <Heart size={48} fill="currentColor" strokeWidth={2} className="drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]" />
      </div>
      <div className="absolute top-40 left-[20%] text-pop-green animate-bounce duration-[3000ms] z-0 opacity-80">
        <Zap size={40} fill="currentColor" strokeWidth={2} className="drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-block bg-white border-2 border-pop-dark text-pop-dark px-4 py-2 rounded-full text-sm font-black mb-8 shadow-hard-sm transform -rotate-2">
              🚀 初期費用 0円ではじめる
            </div>
            
            <h2 className="text-5xl lg:text-8xl font-black leading-[0.95] text-pop-dark mb-8 tracking-tighter-custom">
              スキを<br/>
              シゴトに。<br/>
              <span className="text-pop-purple">バディ</span>と。
            </h2>
            
            <p className="text-xl text-gray-700 mb-10 font-bold leading-relaxed max-w-xl mx-auto lg:mx-0">
              「BASE」でつくる、あなただけのショップ。<br/>
              かわいいデザインも、めんどくさい設定も、<br/>
              全部ネットショップバディにおまかせ！
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <button 
                onClick={onCtaClick}
                className="bg-pop-dark text-white text-lg font-bold px-10 py-5 rounded-2xl hover:bg-pop-purple transition-all duration-200 flex items-center justify-center gap-3 shadow-hard hover:shadow-hard-lg hover:-translate-y-1 active:translate-y-0 active:shadow-none"
              >
                無料で相談する
                <ArrowRight size={20} strokeWidth={3} />
              </button>
            </div>
          </div>

          {/* Visual Content */}
          <div className="flex-1 w-full max-w-lg lg:max-w-full relative">
            <div className="relative z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="bg-white border-4 border-pop-dark rounded-3xl p-3 shadow-hard-lg">
                <div className="bg-pop-gray rounded-xl overflow-hidden aspect-square border-2 border-gray-100 relative group">
                  <img 
                    src="https://picsum.photos/800/800?random=10" 
                    alt="Fashion Item" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  
                  {/* Overlay UI elements to look like an app */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                    <div className="bg-white/90 backdrop-blur border border-pop-dark px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                      ✨ New Arrival
                    </div>
                    <div className="bg-pop-red text-white w-8 h-8 rounded-full flex items-center justify-center border-2 border-pop-dark">
                      <Heart size={14} fill="currentColor" />
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 border-2 border-pop-dark p-4 rounded-xl shadow-hard-sm">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs font-bold text-gray-500 mb-1">POP UP SHOP</p>
                        <p className="text-lg font-black text-pop-dark leading-none">Original T-Shirt</p>
                      </div>
                      <div className="text-xl font-black text-pop-blue">¥3,500</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative behind elements */}
              <div className="absolute -z-10 top-10 -right-10 w-full h-full bg-pop-yellow rounded-3xl border-4 border-pop-dark"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};