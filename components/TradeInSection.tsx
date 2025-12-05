import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Zap, ShieldCheck, Banknote, ChevronDown } from 'lucide-react';
import { Button } from './ui/Button';
import { ModalType, TradeInData } from '../types';

interface TradeInProps {
  onOpenModal: (type: ModalType, data?: TradeInData) => void;
}

const features = [
  {
    icon: Zap,
    title: "Оценка за 5 минут",
    desc: "Наш алгоритм или специалист назовет точную цену моментально."
  },
  {
    icon: Banknote,
    title: "Моментальная выплата",
    desc: "Наличные или перевод на карту сразу после проверки устройства."
  },
  {
    icon: ShieldCheck,
    title: "Безопасная сделка",
    desc: "Отвяжем iCloud при вас и удалим все личные данные безвозвратно."
  },
  {
    icon: CheckCircle2,
    title: "Любое состояние",
    desc: "Выкупаем новые, б/у, разбитые и заблокированные устройства."
  }
];

// Mock data for calculator
const models = [
  { name: "iPhone 15 Pro Max", price: 105000 },
  { name: "iPhone 15 Pro", price: 92000 },
  { name: "iPhone 15", price: 65000 },
  { name: "iPhone 14 Pro Max", price: 85000 },
  { name: "iPhone 14 Pro", price: 75000 },
  { name: "iPhone 14", price: 50000 },
  { name: "iPhone 13 Pro Max", price: 60000 },
  { name: "iPhone 13", price: 35000 },
];

const conditions = [
  { name: "Идеальное", multiplier: 1 },
  { name: "Хорошее (мелкие царапины)", multiplier: 0.9 },
  { name: "Среднее (потертости)", multiplier: 0.8 },
  { name: "Разбитый экран", multiplier: 0.5 },
];

const storages = [
    { name: "128GB", add: 0 },
    { name: "256GB", add: 5000 },
    { name: "512GB", add: 10000 },
    { name: "1TB", add: 15000 },
];

export const TradeInSection: React.FC<TradeInProps> = ({ onOpenModal }) => {
  const [selectedModel, setSelectedModel] = useState(models[3].name);
  const [selectedStorage, setSelectedStorage] = useState(storages[1].name);
  const [selectedCondition, setSelectedCondition] = useState(conditions[0].name);
  const [selectedKit, setSelectedKit] = useState("Полный");
  const [price, setPrice] = useState(0);

  useEffect(() => {
    // Simple calculator logic
    const modelBase = models.find(m => m.name === selectedModel)?.price || 0;
    const storageAdd = storages.find(s => s.name === selectedStorage)?.add || 0;
    const conditionMult = conditions.find(c => c.name === selectedCondition)?.multiplier || 1;
    const kitAdd = selectedKit === "Полный" ? 2000 : 0;

    const finalPrice = (modelBase + storageAdd) * conditionMult + kitAdd;
    // Round to hundreds
    setPrice(Math.round(finalPrice / 100) * 100);
  }, [selectedModel, selectedStorage, selectedCondition, selectedKit]);

  const handleSellClick = () => {
    onOpenModal(ModalType.SELL, {
        model: selectedModel,
        storage: selectedStorage,
        condition: selectedCondition,
        kit: selectedKit,
        estimatedPrice: price.toLocaleString() + ' ₽'
    });
  };

  return (
    <section id="trade-in" className="py-24 relative bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Продайте старый iPhone <br />
              <span className="text-gray-500">максимально выгодно.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Мы предлагаем цены выше, чем в Trade-in официальных реселлеров. 
              Не тратьте время на доски объявлений и встречи с незнакомцами.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {features.map((feature, idx) => (
                <div key={idx} className="flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-white">
                    <feature.icon size={20} />
                  </div>
                  <h3 className="font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>

            <div className="hidden lg:block">
                 <Button onClick={() => onOpenModal(ModalType.SELL)}>
                    Узнать стоимость
                 </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl blur-2xl" />
            <div className="relative bg-neutral-900/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 overflow-hidden shadow-2xl">
                
                <h3 className="text-xl font-semibold text-white mb-6">Калькулятор стоимости</h3>

                {/* Interactive Form */}
                <div className="space-y-6">
                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <label className="text-gray-400">Модель</label>
                        <div className="relative">
                            <select 
                                value={selectedModel}
                                onChange={(e) => setSelectedModel(e.target.value)}
                                className="appearance-none bg-transparent text-white font-medium text-right pr-6 focus:outline-none cursor-pointer hover:text-gray-200"
                            >
                                {models.map(m => <option key={m.name} value={m.name} className="bg-neutral-800">{m.name}</option>)}
                            </select>
                            <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                        </div>
                    </div>

                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <label className="text-gray-400">Память</label>
                        <div className="relative">
                            <select 
                                value={selectedStorage}
                                onChange={(e) => setSelectedStorage(e.target.value)}
                                className="appearance-none bg-transparent text-white font-medium text-right pr-6 focus:outline-none cursor-pointer hover:text-gray-200"
                            >
                                {storages.map(s => <option key={s.name} value={s.name} className="bg-neutral-800">{s.name}</option>)}
                            </select>
                            <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                        </div>
                    </div>

                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <label className="text-gray-400">Состояние</label>
                         <div className="relative max-w-[200px]">
                            <select 
                                value={selectedCondition}
                                onChange={(e) => setSelectedCondition(e.target.value)}
                                className="appearance-none bg-transparent text-white font-medium text-right pr-6 focus:outline-none cursor-pointer w-full hover:text-gray-200 truncate"
                            >
                                {conditions.map(c => <option key={c.name} value={c.name} className="bg-neutral-800">{c.name}</option>)}
                            </select>
                            <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                        </div>
                    </div>

                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                        <label className="text-gray-400">Комплект</label>
                         <div className="relative">
                            <select 
                                value={selectedKit}
                                onChange={(e) => setSelectedKit(e.target.value)}
                                className="appearance-none bg-transparent text-white font-medium text-right pr-6 focus:outline-none cursor-pointer hover:text-gray-200"
                            >
                                <option className="bg-neutral-800" value="Полный">Полный</option>
                                <option className="bg-neutral-800" value="Частичный">Частичный</option>
                                <option className="bg-neutral-800" value="Только телефон">Только телефон</option>
                            </select>
                            <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                        </div>
                    </div>

                    <div className="pt-4">
                        <span className="text-gray-400 block mb-1 text-sm">Предварительная оценка</span>
                        <div className="flex items-baseline gap-2">
                             <span className="text-4xl font-bold text-white tracking-tight">
                                {price.toLocaleString()} ₽
                             </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">* Итоговая цена может отличаться после диагностики</p>
                    </div>

                    <div className="pt-2">
                        <Button className="w-full" variant="secondary" onClick={handleSellClick}>
                            Продать сейчас
                        </Button>
                    </div>
                </div>
            </div>
          </motion.div>
            
          <div className="lg:hidden">
                <Button className="w-full" onClick={() => onOpenModal(ModalType.SELL)}>
                    Узнать стоимость
                </Button>
          </div>

        </div>
      </div>
    </section>
  );
};