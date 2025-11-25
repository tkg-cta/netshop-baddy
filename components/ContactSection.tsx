import React from 'react';
import { Send, Mail } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-pop-yellow relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-pop-red/20 rounded-full blur-2xl"></div>

      <div className="container mx-auto max-w-2xl relative z-10">
        <div className="bg-white rounded-3xl p-8 md:p-12 border-4 border-pop-dark shadow-hard-lg">
            <div className="text-center mb-10">
            <div className="w-16 h-16 bg-pop-gray rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-pop-dark">
                <Mail size={32} className="text-pop-dark" />
            </div>
            <h2 className="text-3xl font-black text-pop-dark mb-2">
                Let's Talk!
            </h2>
            <p className="text-gray-600 font-bold">
                まずは気軽にチャット感覚で。<br/>
                あなたの「やりたい」を聞かせて！
            </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
                <div className="group">
                <label className="block text-xs font-black text-pop-dark uppercase tracking-wider mb-2">Name</label>
                <input 
                    type="text" 
                    className="w-full bg-pop-gray border-2 border-gray-200 focus:bg-white focus:border-pop-purple rounded-xl px-4 py-3 outline-none transition-all font-bold text-pop-dark placeholder-gray-400"
                    placeholder="山田 花子"
                />
                </div>
                <div className="group">
                <label className="block text-xs font-black text-pop-dark uppercase tracking-wider mb-2">Email</label>
                <input 
                    type="email" 
                    className="w-full bg-pop-gray border-2 border-gray-200 focus:bg-white focus:border-pop-purple rounded-xl px-4 py-3 outline-none transition-all font-bold text-pop-dark placeholder-gray-400"
                    placeholder="hello@example.com"
                />
                </div>
            </div>

            <div className="group">
                <label className="block text-xs font-black text-pop-dark uppercase tracking-wider mb-2">Message</label>
                <textarea 
                rows={4}
                className="w-full bg-pop-gray border-2 border-gray-200 focus:bg-white focus:border-pop-purple rounded-xl px-4 py-3 outline-none transition-all font-bold text-pop-dark placeholder-gray-400 resize-none"
                placeholder="アクセサリーショップを開きたいです！"
                />
            </div>

            <button className="w-full bg-pop-dark text-white font-black text-lg py-4 rounded-xl hover:bg-pop-purple transition-all duration-300 shadow-hard hover:shadow-hard-lg flex items-center justify-center gap-3 hover:-translate-y-1 active:translate-y-0 active:shadow-none border-2 border-transparent">
                <span>送信する</span>
                <Send size={20} />
            </button>
            </form>
        </div>
      </div>
    </section>
  );
};