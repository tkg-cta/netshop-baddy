import React from 'react';
import { Coins, ShieldCheck, Zap } from 'lucide-react';

export const ServiceExplanation: React.FC = () => {
  return (
    <section className="py-24 bg-white border-b border-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl font-black text-pop-dark mb-6 tracking-tight">
            Why <span className="relative inline-block px-2">
                <span className="absolute inset-0 bg-pop-yellow transform -skew-x-12 -z-10 rounded-sm"></span>
                0 Yen?
            </span>
          </h2>
          <p className="text-gray-600 text-lg font-bold">
            リスクなしで、最高のスタートを。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Card 1 */}
          <div className="bg-white rounded-xl p-8 border-4 border-pop-dark shadow-hard hover:shadow-hard-lg transition-all duration-300">
            <div className="w-16 h-16 bg-pop-purple text-white rounded-xl flex items-center justify-center mb-6 border-2 border-pop-dark shadow-sm">
              <Coins size={32} strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-black text-pop-dark mb-3">No Risk</h3>
            <p className="text-gray-600 text-sm leading-relaxed font-bold">
              制作費は完全無料。売れた時にだけ手数料が発生する「レベニューシェア」方式だから、初めてでも安心。
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl p-8 border-4 border-pop-dark shadow-hard hover:shadow-hard-lg transition-all duration-300">
            <div className="w-16 h-16 bg-pop-blue text-white rounded-xl flex items-center justify-center mb-6 border-2 border-pop-dark shadow-sm">
              <Zap size={32} strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-black text-pop-dark mb-3">Speedy</h3>
            <p className="text-gray-600 text-sm leading-relaxed font-bold">
              最短3日でオープン可能。面倒なサーバー契約もドメイン設定も不要。すぐに商品を販売できます。
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl p-8 border-4 border-pop-dark shadow-hard hover:shadow-hard-lg transition-all duration-300">
            <div className="w-16 h-16 bg-pop-green text-white rounded-xl flex items-center justify-center mb-6 border-2 border-pop-dark shadow-sm">
              <ShieldCheck size={32} strokeWidth={2.5} />
            </div>
            <h3 className="text-2xl font-black text-pop-dark mb-3">Reliable</h3>
            <p className="text-gray-600 text-sm leading-relaxed font-bold">
              国内最大級「BASE」オフィシャルパートナーによる制作。セキュリティも決済も万全の状態でお渡し。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};