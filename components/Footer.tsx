import React from 'react';
import { Smartphone, Instagram, Send, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="contact" className="bg-black border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-100 to-gray-500 flex items-center justify-center">
                    <Smartphone className="w-4 h-4 text-black" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">iPrime</span>
            </div>
            <p className="text-gray-500 max-w-sm mb-6">
                Премиальный сервис по скупке и продаже техники Apple. Работаем честно, быстро и конфиденциально.
            </p>
            <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                    <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                    <Send size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                    <Mail size={18} />
                </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Навигация</h4>
            <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#trade-in" className="hover:text-white transition-colors">Продать iPhone</a></li>
                <li><a href="#resellers" className="hover:text-white transition-colors">Партнерам</a></li>
                <li><a href="#process" className="hover:text-white transition-colors">Как это работает</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Контакты</h4>
            <ul className="space-y-4 text-sm text-gray-500">
                <li className="flex items-start gap-3">
                    <span className="text-white">Адрес:</span>
                    Москва, Пресненская наб., 12 (Москва-Сити)
                </li>
                <li className="flex items-start gap-3">
                    <span className="text-white">Телефон:</span>
                    +7 (999) 000-00-00
                </li>
                <li className="flex items-start gap-3">
                    <span className="text-white">Время:</span>
                    Ежедневно 10:00 - 21:00
                </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
            <p>&copy; 2024 iPrime Resell. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-gray-400">Политика конфиденциальности</a>
                <a href="#" className="hover:text-gray-400">Публичная оферта</a>
            </div>
        </div>
      </div>
    </footer>
  );
};