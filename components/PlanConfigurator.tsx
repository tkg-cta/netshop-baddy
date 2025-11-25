import React, { useState } from 'react';
import { Check, Plus, ShoppingBag, Sparkles, Zap, Shield } from 'lucide-react';
import { OPTION_PLANS, BASIC_PLAN_FEATURES } from '../constants';

export const PlanConfigurator: React.FC = () => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const toggleOption = (id: string) => {
    setSelectedOptions(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  return (
    <section className="py-32 relative overflow-hidden">
        {/* Background Split */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-pop-gray/50 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="bg-pop-blue text-white px-4 py-1 rounded-full text-sm font-bold border-2 border-pop-dark shadow-hard-sm inline-block mb-4 transform -rotate-2">
            Customize
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-pop-dark mb-4 tracking-tight">
            自分だけのプランをつくろう
          </h2>
          <p className="text-xl text-gray-600 font-bold">
            基本プランに必要なオプションをトッピング！
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 max-w-7xl mx-auto items-start">
          
          {/* Left: Builder Area */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* CORE PLAN */}
            <div className="relative">
                <div className="absolute -left-3 -top-3 z-20 bg-pop-dark text-white px-3 py-1 text-xs font-black uppercase tracking-widest border-2 border-white shadow-sm transform -rotate-3">
                    必须
                </div>
                <div className="bg-white rounded-3xl p-8 border-4 border-pop-dark shadow-hard-lg relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-pop-yellow rounded-bl-full opacity-20 transition-transform group-hover:scale-110 origin-top-right"></div>
                    
                    <div className="flex items-start justify-between mb-8 relative z-10">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-pop-dark text-white rounded-2xl flex items-center justify-center border-2 border-pop-dark shadow-sm">
                                <ShoppingBag size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-pop-dark">Basic Plan</h3>
                                <p className="text-sm font-bold text-gray-500">まずはここからスタート</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="bg-pop-green/20 text-pop-dark-green px-3 py-1 rounded-lg text-xs font-bold mb-1 inline-block">
                                初期費用
                            </div>
                            <div className="text-4xl font-black text-pop-dark tracking-tighter">¥0</div>
                        </div>
                    </div>

                    <div className="bg-pop-gray rounded-2xl p-6 border-2 border-dashed border-gray-300">
                        <p className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-wider">Includes</p>
                        <ul className="grid sm:grid-cols-2 gap-4">
                            {BASIC_PLAN_FEATURES.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm font-bold text-pop-dark">
                                <div className="mt-0.5 w-4 h-4 rounded-full bg-pop-green flex items-center justify-center shrink-0 border border-pop-dark">
                                    <Check size={10} className="text-white" strokeWidth={4} />
                                </div>
                                {feature}
                            </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* CONNECTING LINE */}
            <div className="flex justify-center -my-4 relative z-0">
                 <div className="bg-pop-gray border-2 border-pop-dark rounded-full p-2 text-pop-dark">
                    <Plus size={24} strokeWidth={3} />
                 </div>
            </div>

            {/* OPTIONS GRID */}
            <div>
                <h4 className="text-xl font-black text-pop-dark mb-6 flex items-center gap-2">
                    <span className="w-2 h-8 bg-pop-purple rounded-full"></span>
                    選べるオプション
                </h4>
                <div className="grid gap-5">
                {OPTION_PLANS.map((plan) => {
                    const isSelected = selectedOptions.includes(plan.id);
                    const Icon = plan.icon;
                    
                    return (
                    <div 
                        key={plan.id}
                        onClick={() => toggleOption(plan.id)}
                        className={`
                        cursor-pointer rounded-2xl p-6 border-4 transition-all duration-200 relative overflow-hidden group
                        ${isSelected 
                            ? 'bg-white border-pop-purple shadow-hard translate-x-[-2px] translate-y-[-2px]' 
                            : 'bg-white border-gray-200 hover:border-gray-400'
                        }
                        `}
                    >
                        {isSelected && (
                             <div className="absolute top-0 right-0 bg-pop-purple text-white px-3 py-1 text-xs font-bold rounded-bl-xl border-l-2 border-b-2 border-pop-dark">
                                Added
                             </div>
                        )}
                        <div className="flex items-center gap-6 relative z-10">
                        <div className={`
                            w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 border-2 border-pop-dark shadow-hard-sm transition-transform group-hover:rotate-6
                            ${plan.color}
                        `}>
                            <Icon size={24} strokeWidth={2.5} />
                        </div>
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                                <h3 className="text-lg font-black text-pop-dark">{plan.title}</h3>
                                <span className="text-[10px] px-2 py-0.5 rounded-md bg-pop-dark text-white font-bold">
                                    {plan.badge}
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 font-bold leading-relaxed">{plan.description}</p>
                        </div>
                        <div className={`
                            w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300
                            ${isSelected 
                                ? 'bg-pop-purple border-pop-dark text-white scale-110 shadow-sm' 
                                : 'border-gray-300 bg-gray-50 group-hover:border-gray-400'
                            }
                        `}>
                            <Check size={16} strokeWidth={4} className={`transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
                        </div>
                        </div>
                    </div>
                    );
                })}
                </div>
            </div>
          </div>

          {/* Right: Sticky Summary (Looks like an app UI) */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-pop-dark text-white rounded-[2rem] p-8 shadow-hard-lg border-4 border-pop-dark relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

              <div className="flex items-center justify-between mb-8 border-b border-gray-800 pb-6 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                        <ShoppingBag size={20} className="text-pop-yellow" />
                    </div>
                    <span className="font-black text-lg">Your Plan</span>
                </div>
                <div className="px-3 py-1 bg-pop-green text-pop-dark rounded-full text-xs font-black animate-pulse">
                    READY
                </div>
              </div>

              <div className="space-y-4 mb-8 min-h-[180px]">
                {/* Basic Item */}
                <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-pop-yellow rounded-full"></div>
                    <span className="font-bold text-sm text-gray-200">Basic Plan</span>
                  </div>
                  <span className="text-xs font-bold text-gray-500">INCLUDED</span>
                </div>
                
                {/* Selected Options */}
                {selectedOptions.length > 0 ? (
                    selectedOptions.map(optId => {
                    const plan = OPTION_PLANS.find(p => p.id === optId);
                    if(!plan) return null;
                    return (
                        <div key={optId} className="bg-gray-800/80 rounded-xl p-4 border border-gray-600 flex justify-between items-center animate-in slide-in-from-bottom-2 fade-in duration-300">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-pop-purple rounded-full"></div>
                            <span className="font-bold text-sm">{plan.title}</span>
                        </div>
                        <Check size={14} className="text-pop-green" />
                        </div>
                    );
                    })
                ) : (
                    <div className="text-center py-8 border-2 border-dashed border-gray-800 rounded-xl">
                        <p className="text-gray-500 text-xs font-bold">オプションを選択してね！</p>
                    </div>
                )}
              </div>

              <div className="bg-white rounded-2xl p-5 mb-6 text-pop-dark relative z-10">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-gray-500">TOTAL ESTIMATE</span>
                    <span className="text-xs font-bold bg-pop-red/10 text-pop-red px-2 py-0.5 rounded">初期費用</span>
                </div>
                <div className="text-right">
                    <span className="text-4xl font-black tracking-tight">¥0</span>
                </div>
              </div>

              <button className="w-full bg-pop-yellow text-pop-dark font-black text-lg py-4 rounded-xl hover:bg-white hover:scale-[1.02] transition-all duration-200 shadow-lg active:scale-95 flex items-center justify-center gap-2">
                <Sparkles size={20} />
                この内容で相談する
              </button>
            </div>
            
            <p className="text-center text-xs font-bold text-gray-400 mt-6">
                ※ 3営業日以内にご連絡します
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};