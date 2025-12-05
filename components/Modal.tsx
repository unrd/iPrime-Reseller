import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { ModalType, TradeInData } from '../types';
import { Button } from './ui/Button';

interface ModalProps {
  isOpen: boolean;
  type: ModalType;
  initialData?: TradeInData;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, type, initialData, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    device: '',
    note: ''
  });

  // Pre-fill form if initialData is provided
  useEffect(() => {
    if (initialData) {
        const deviceString = `${initialData.model} ${initialData.storage}, Состояние: ${initialData.condition}, Комплект: ${initialData.kit}. (Оценка: ${initialData.estimatedPrice})`;
        setFormData(prev => ({
            ...prev,
            device: deviceString
        }));
    } else {
        setFormData(prev => ({ ...prev, device: '' }));
    }
  }, [initialData, isOpen]);

  const isSell = type === ModalType.SELL;
  const title = isSell ? "Оценка устройства" : "Заявка на партнерство";
  const subtitle = isSell 
    ? "Заполните контактные данные. Мы свяжемся с вами для подтверждения оценки."
    : "Оставьте контакты, чтобы получить оптовый прайс-лист и условия работы.";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
        setStep(2);
    }, 1000);
  };

  const handleClose = () => {
    setStep(1);
    setFormData({ name: '', phone: '', device: '', note: '' });
    onClose();
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-neutral-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-neutral-800/50">
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <button 
                onClick={handleClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
                {step === 1 ? (
                   <form onSubmit={handleSubmit} className="space-y-4">
                     {initialData && isSell && (
                         <div className="p-3 bg-white/5 border border-white/10 rounded-lg mb-4">
                             <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Вы выбрали</p>
                             <p className="text-sm text-white font-medium">{initialData.model} {initialData.storage}</p>
                             <p className="text-sm text-yellow-500 font-bold mt-1">~ {initialData.estimatedPrice}</p>
                         </div>
                     )}

                     <p className="text-gray-400 text-sm mb-6">{subtitle}</p>
                     
                     <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Ваше имя</label>
                        <input 
                            required
                            type="text" 
                            className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all"
                            placeholder="Иван"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                     </div>

                     <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Телефон / Telegram</label>
                        <input 
                            required
                            type="text" 
                            className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all"
                            placeholder="+7 (999) 000-00-00"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                     </div>

                     {isSell && !initialData && (
                         <div>
                            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Модель устройства</label>
                            <input 
                                required
                                type="text" 
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all"
                                placeholder="iPhone 13 Pro 128GB"
                                value={formData.device}
                                onChange={(e) => setFormData({...formData, device: e.target.value})}
                            />
                         </div>
                     )}

                     {/* Hidden input to ensure data is submitted even if pre-filled field is not shown */}
                     {initialData && <input type="hidden" value={formData.device} />}

                     {!isSell && (
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Комментарий (опционально)</label>
                            <textarea 
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/30 transition-all h-24 resize-none"
                                placeholder="Интересуют модели 14/15 серии..."
                                value={formData.note}
                                onChange={(e) => setFormData({...formData, note: e.target.value})}
                            />
                        </div>
                     )}

                     <div className="pt-4">
                        <Button type="submit" className="w-full">
                            {isSell ? 'Подтвердить заявку' : 'Отправить заявку'}
                        </Button>
                     </div>
                     <p className="text-[10px] text-center text-gray-600 mt-3">
                        Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.
                     </p>
                   </form>
                ) : (
                    <div className="text-center py-10">
                        <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Send size={32} />
                        </div>
                        <h4 className="text-2xl font-bold text-white mb-2">Заявка принята!</h4>
                        <p className="text-gray-400 mb-8 max-w-xs mx-auto">
                            Менеджер свяжется с вами в течение 15 минут по номеру: <br/>
                            <span className="text-white">{formData.phone}</span>
                        </p>
                        <Button onClick={handleClose} variant="secondary">Отлично</Button>
                    </div>
                )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};