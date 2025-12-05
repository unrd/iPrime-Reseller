import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TradeInSection } from './components/TradeInSection';
import { ResellerSection } from './components/ResellerSection';
import { Footer } from './components/Footer';
import { Modal } from './components/Modal';
import { ModalType, TradeInData } from './types';
import { Check, Smartphone, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const ProcessSection = () => {
    const steps = [
        {
            icon: Search,
            title: "Заявка",
            desc: "Оставляете заявку на сайте или пишете в мессенджер"
        },
        {
            icon: Smartphone,
            title: "Оценка",
            desc: "Договариваемся о предварительной цене онлайн"
        },
        {
            icon: Check,
            title: "Сделка",
            desc: "Встречаемся в офисе или приезжает курьер. Оплата сразу."
        }
    ];

    return (
        <section id="process" className="py-24 bg-black border-t border-white/5">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Как проходит сделка</h2>
                    <p className="text-gray-500">Простой и прозрачный процесс за 3 шага</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
                    
                    {steps.map((step, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="relative z-10 flex flex-col items-center text-center"
                        >
                            <div className="w-24 h-24 rounded-full bg-black border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                                <step.icon className="text-white w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                            <p className="text-sm text-gray-500 max-w-xs">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
             </div>
        </section>
    )
}

const App: React.FC = () => {
  const [modalType, setModalType] = useState<ModalType>(ModalType.NONE);
  const [modalData, setModalData] = useState<TradeInData | undefined>(undefined);

  const openModal = (type: ModalType, data?: TradeInData) => {
    setModalData(data);
    setModalType(type);
  };
  
  const closeModal = () => {
    setModalType(ModalType.NONE);
    // Don't clear data immediately to prevent flickering during close animation
    setTimeout(() => setModalData(undefined), 300);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
      <Navbar onOpenModal={openModal} />
      
      <main>
        <Hero onOpenModal={openModal} />
        <TradeInSection onOpenModal={openModal} />
        <ResellerSection onOpenModal={openModal} />
        <ProcessSection />
      </main>

      <Footer />
      
      <Modal 
        isOpen={modalType !== ModalType.NONE} 
        type={modalType} 
        initialData={modalData}
        onClose={closeModal} 
      />
    </div>
  );
};

export default App;