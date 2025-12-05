import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Package, Globe } from 'lucide-react';
import { Button } from './ui/Button';
import { ModalType } from '../types';

interface ResellerProps {
  onOpenModal: (type: ModalType) => void;
}

export const ResellerSection: React.FC<ResellerProps> = ({ onOpenModal }) => {
  return (
    <section id="resellers" className="py-24 relative overflow-hidden bg-neutral-950">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            Для реселлеров и оптовиков
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Получите доступ к эксклюзивному прайс-листу. Покупайте проверенную технику Apple оптом с доставкой по всей стране.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: TrendingUp,
              title: "Выгодные цены",
              desc: "Маржинальность до 30% для наших партнеров. Гибкая система скидок от объема."
            },
            {
              icon: Package,
              title: "Постоянное наличие",
              desc: "Склад пополняется ежедневно. Всегда в наличии актуальные модели iPhone."
            },
            {
              icon: Globe,
              title: "Отправка в регионы",
              desc: "Быстрая и застрахованная доставка СДЭК по всей России в день заказа."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="text-yellow-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-3xl p-8 md:p-12 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8"
        >
            <div>
                <h3 className="text-2xl font-bold text-white mb-2">Получить оптовый прайс-лист</h3>
                <p className="text-gray-400">Оставьте заявку и менеджер свяжется с вами в Telegram или WhatsApp.</p>
            </div>
            <div className="flex gap-4">
                <Button onClick={() => onOpenModal(ModalType.PARTNER)} className="whitespace-nowrap">
                   <Users className="mr-2 h-4 w-4" />
                   Стать партнером
                </Button>
            </div>
        </motion.div>
      </div>
    </section>
  );
};