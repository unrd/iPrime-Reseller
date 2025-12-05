import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ArrowRight, Star } from 'lucide-react';
import { ModalType } from '../types';

interface HeroProps {
  onOpenModal: (type: ModalType) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-white/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8">
            <span className="flex items-center gap-1 text-yellow-500"><Star size={12} fill="currentColor" /> Premium Service</span>
            <span className="w-1 h-1 rounded-full bg-gray-500" />
            <span>Best Prices Guaranteed</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 mb-8"
        >
          Превратите технику <br className="hidden md:block" />
          в наличные
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Премиальный сервис по выкупу техники Apple. Честная оценка за 5 минут, мгновенная выплата и эксклюзивные условия для оптовых партнеров.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" onClick={() => onOpenModal(ModalType.SELL)}>
            Оценить iPhone
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="secondary" size="lg" onClick={() => onOpenModal(ModalType.PARTNER)}>
            Стать партнером
          </Button>
        </motion.div>

        {/* Abstract Device Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="mt-20 relative mx-auto max-w-4xl"
        >
           <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-2xl">
             <div className="absolute inset-0 bg-gradient-to-tr from-gray-900 to-black opacity-80" />
             <img 
               src="https://picsum.photos/1200/675" 
               alt="Premium Devices" 
               className="w-full h-full object-cover opacity-50 mix-blend-overlay"
             />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                   <h3 className="text-2xl font-light text-white/80">iPhone 13 • 14 • 15 • 16 Series</h3>
                   <p className="text-sm text-gray-500 mt-2">Принимаем все модели в любом состоянии</p>
                </div>
             </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};