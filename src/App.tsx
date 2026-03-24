import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Heart, 
  MessageCircle, 
  ChevronRight, 
  CheckCircle2,
  AlertCircle,
  Smile,
  Meh,
  Frown,
  ArrowLeft,
  Star,
  CreditCard,
  Gift,
  Info,
  ExternalLink
} from 'lucide-react';

// --- Types ---
type Mood = 'good' | 'neutral' | 'bad' | null;
type View = 'home' | 'booking' | 'tracker' | 'success' | 'about' | 'reviews' | 'payment';

// --- Mock Data ---
const SPECIALIST = {
  name: "Андрей Мешков",
  title: "Клинический психолог, аддиктолог",
  bio: "Специализируюсь на лечении алкогольной, наркотической и игровой зависимостей. Помогаю преодолеть созависимость и вернуться к полноценной жизни. Мой опыт — более 10 лет успешной практики в реабилитационных центрах и частном консультировании.",
  expertise: ["Лечение зависимостей", "Когнитивно-поведенческая терапия", "Семейное консультирование", "Профилактика рецидивов"],
  phone: "+79601366208"
};

const REVIEWS = [
  { id: 1, name: "Михаил", text: "Андрей помог мне в самый сложный период. Очень благодарен за профессионализм и поддержку.", rating: 5 },
  { id: 2, name: "Елена", text: "Работаем уже 3 месяца. Вижу реальный прогресс в отношениях с семьей.", rating: 5 },
  { id: 3, name: "Сергей", text: "Честный и прямой подход. То, что мне было нужно, чтобы бросить играть.", rating: 4 }
];

const AVAILABLE_DATES = [
  "2026-03-25", "2026-03-26", "2026-03-27", "2026-03-30", "2026-03-31"
];

const TIME_SLOTS = [
  "09:00", "10:30", "12:00", "14:00", "15:30", "17:00"
];

const BONUS_PROGRAM = {
  balance: 500,
  description: "Копите баллы за каждую сессию и используйте их для оплаты будущих встреч."
};

// --- Components ---

export default function App() {
  const [view, setView] = useState<View>('home');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood>(null);

  const handleBooking = () => {
    if (selectedDate && selectedTime) {
      setView('payment');
    }
  };

  const confirmPayment = () => {
    setView('success');
  };

  const resetBooking = () => {
    setSelectedDate(null);
    setSelectedTime(null);
    setView('home');
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-white shadow-xl overflow-hidden relative">
      {/* Header */}
      <header className="p-6 flex items-center justify-between border-b border-brand-100 bg-white sticky top-0 z-20">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
          <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center text-white">
            <Heart size={18} fill="currentColor" />
          </div>
          <span className="font-serif font-bold text-xl tracking-tight">Путь к Себе</span>
        </div>
        {view !== 'home' && (
          <button 
            onClick={() => setView('home')}
            className="text-brand-500 hover:text-brand-700 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
        )}
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-6 space-y-8"
            >
              {/* Specialist Profile Card */}
              <section className="space-y-4">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group cursor-pointer bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center" onClick={() => setView('about')}>
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }} />
                  <div className="flex flex-col items-center gap-4 text-white p-8 text-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <Heart size={40} fill="currentColor" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold">{SPECIALIST.name}</h1>
                      <p className="text-brand-100 text-sm flex items-center justify-center gap-1">
                        {SPECIALIST.title} <Info size={14} />
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Bonus Balance */}
              <section className="p-4 bg-brand-50 rounded-2xl border border-brand-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
                    <Gift size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-brand-400">Ваши бонусы</p>
                    <p className="text-lg font-bold text-brand-700">{BONUS_PROGRAM.balance} баллов</p>
                  </div>
                </div>
                <button className="text-brand-500 text-xs font-bold underline">Как потратить?</button>
              </section>

              {/* Quick Actions Grid */}
              <section className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setView('booking')}
                  className="flex flex-col items-center justify-center p-6 bg-brand-500 text-white rounded-3xl gap-3 shadow-md hover:bg-brand-600 transition-all active:scale-95"
                >
                  <CalendarIcon size={28} />
                  <span className="font-medium text-sm">Записаться</span>
                </button>
                <button 
                  onClick={() => setView('tracker')}
                  className="flex flex-col items-center justify-center p-6 bg-brand-100 text-brand-800 rounded-3xl gap-3 hover:bg-brand-200 transition-all active:scale-95"
                >
                  <Smile size={28} />
                  <span className="font-medium text-sm">Дневник</span>
                </button>
                <button 
                  onClick={() => setView('reviews')}
                  className="flex flex-col items-center justify-center p-6 bg-white border border-brand-200 text-brand-800 rounded-3xl gap-3 hover:bg-brand-50 transition-all active:scale-95"
                >
                  <Star size={28} className="text-yellow-500" />
                  <span className="font-medium text-sm">Отзывы</span>
                </button>
                <button 
                  onClick={() => setView('about')}
                  className="flex flex-col items-center justify-center p-6 bg-white border border-brand-200 text-brand-800 rounded-3xl gap-3 hover:bg-brand-50 transition-all active:scale-95"
                >
                  <Info size={28} className="text-brand-500" />
                  <span className="font-medium text-sm">Об Андрее</span>
                </button>
              </section>

              {/* Emergency Section */}
              <section className="p-5 bg-red-50 border border-red-100 rounded-3xl space-y-3">
                <div className="flex items-center gap-2 text-red-600">
                  <AlertCircle size={20} />
                  <h3 className="font-bold">Нужна помощь сейчас?</h3>
                </div>
                <p className="text-sm text-red-800">Если вы чувствуете, что не справляетесь, позвоните Андрею напрямую:</p>
                <a 
                  href={`tel:${SPECIALIST.phone}`} 
                  className="flex items-center justify-between p-3 bg-white rounded-xl text-red-600 font-bold shadow-sm"
                >
                  <span>{SPECIALIST.phone}</span>
                  <Phone size={18} />
                </a>
              </section>
            </motion.div>
          )}

          {view === 'about' && (
            <motion.div 
              key="about"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-6 space-y-6"
            >
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-md bg-brand-50 border border-brand-100 flex items-center justify-center">
                <div className="text-brand-500 flex flex-col items-center gap-2">
                  <User size={48} />
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-50">Профиль специалиста</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold">Об Андрее Мешкове</h2>
              <div className="space-y-4 text-brand-800 leading-relaxed">
                <p className="font-serif text-xl italic">"{SPECIALIST.bio}"</p>
                <div className="space-y-2">
                  <h3 className="font-bold text-brand-950 uppercase text-xs tracking-widest">Специализация:</h3>
                  <div className="flex flex-wrap gap-2">
                    {SPECIALIST.expertise.map(item => (
                      <span key={item} className="px-3 py-1 bg-brand-100 text-brand-700 rounded-full text-xs font-medium">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-4 bg-brand-50 rounded-2xl border border-brand-100">
                  <h3 className="font-bold mb-2">Образование и опыт</h3>
                  <ul className="text-sm space-y-2 list-disc pl-4">
                    <li>Высшее психологическое образование</li>
                    <li>Сертифицированный аддиктолог</li>
                    <li>Более 10 лет частной практики</li>
                    <li>Сотни успешных кейсов реабилитации</li>
                  </ul>
                </div>
              </div>
              <button 
                onClick={() => setView('booking')}
                className="w-full py-4 bg-brand-500 text-white rounded-2xl font-bold shadow-lg"
              >
                Записаться на консультацию
              </button>
            </motion.div>
          )}

          {view === 'reviews' && (
            <motion.div 
              key="reviews"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-6 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold">Отзывы</h2>
                <div className="flex items-center gap-1 text-yellow-500 font-bold">
                  <Star size={20} fill="currentColor" />
                  <span>4.9</span>
                </div>
              </div>
              <div className="space-y-4">
                {REVIEWS.map(review => (
                  <div key={review.id} className="p-5 bg-white border border-brand-100 rounded-3xl shadow-sm space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold">{review.name}</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} fill={i < review.rating ? "#eab308" : "none"} className={i < review.rating ? "text-yellow-500" : "text-brand-200"} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-brand-600 italic">"{review.text}"</p>
                  </div>
                ))}
              </div>
              <button className="w-full py-4 border-2 border-dashed border-brand-200 text-brand-400 rounded-2xl font-medium hover:bg-brand-50 transition-colors">
                Оставить свой отзыв
              </button>
            </motion.div>
          )}

          {view === 'booking' && (
            <motion.div 
              key="booking"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-6 space-y-8"
            >
              <div className="space-y-2">
                <h2 className="text-3xl font-bold">Запись</h2>
                <p className="text-brand-500">Выберите удобное время</p>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-400">Дата</label>
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                  {AVAILABLE_DATES.map(date => {
                    const d = new Date(date);
                    const isSelected = selectedDate === date;
                    return (
                      <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center transition-all ${
                          isSelected ? 'bg-brand-500 text-white shadow-lg scale-105' : 'bg-brand-100 text-brand-800'
                        }`}
                      >
                        <span className="text-[10px] uppercase font-bold opacity-60">
                          {d.toLocaleDateString('ru-RU', { weekday: 'short' })}
                        </span>
                        <span className="text-xl font-bold">{d.getDate()}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedDate && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-400">Время</label>
                  <div className="grid grid-cols-3 gap-3">
                    {TIME_SLOTS.map(time => {
                      const isSelected = selectedTime === time;
                      return (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`py-3 rounded-xl font-medium transition-all ${
                            isSelected ? 'bg-brand-500 text-white shadow-md' : 'bg-brand-50 text-brand-800 border border-brand-100'
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              <div className="pt-4">
                <button
                  disabled={!selectedDate || !selectedTime}
                  onClick={handleBooking}
                  className="w-full py-4 bg-brand-500 text-white rounded-2xl font-bold shadow-lg disabled:opacity-50 disabled:shadow-none transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  Перейти к оплате
                  <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {view === 'payment' && (
            <motion.div 
              key="payment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-6 space-y-8"
            >
              <div className="space-y-2">
                <h2 className="text-3xl font-bold">Оплата</h2>
                <p className="text-brand-500">Подтвердите вашу запись</p>
              </div>

              <div className="p-5 bg-brand-50 rounded-3xl border border-brand-100 space-y-4">
                <div className="flex justify-between items-center border-b border-brand-200 pb-3">
                  <span className="text-brand-600">Консультация</span>
                  <span className="font-bold">5000 ₽</span>
                </div>
                <div className="flex justify-between items-center text-green-600">
                  <span className="flex items-center gap-1"><Gift size={14} /> Бонусы</span>
                  <span className="font-bold">-500 ₽</span>
                </div>
                <div className="flex justify-between items-center text-xl font-bold pt-2">
                  <span>Итого</span>
                  <span>4500 ₽</span>
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={confirmPayment}
                  className="w-full py-4 bg-brand-500 text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-3"
                >
                  <CreditCard size={20} />
                  Оплатить картой
                </button>
                <button 
                  onClick={confirmPayment}
                  className="w-full py-4 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2"
                >
                  <span className="text-xl"></span> Pay
                </button>
              </div>

              <p className="text-[10px] text-center text-brand-400 px-6">
                Нажимая кнопку оплаты, вы соглашаетесь с правилами отмены и политикой конфиденциальности.
              </p>
            </motion.div>
          )}

          {view === 'tracker' && (
            <motion.div 
              key="tracker"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-6 space-y-8"
            >
              <div className="space-y-2 text-center">
                <h2 className="text-3xl font-bold">Дневник</h2>
                <p className="text-brand-500 italic font-serif">Как вы чувствуете себя сейчас?</p>
              </div>

              <div className="flex justify-around py-8">
                <button 
                  onClick={() => setMood('good')}
                  className={`flex flex-col items-center gap-3 p-4 rounded-3xl transition-all ${mood === 'good' ? 'bg-green-100 scale-110' : 'opacity-50'}`}
                >
                  <Smile size={64} className="text-green-600" />
                  <span className="font-bold text-green-700">Хорошо</span>
                </button>
                <button 
                  onClick={() => setMood('neutral')}
                  className={`flex flex-col items-center gap-3 p-4 rounded-3xl transition-all ${mood === 'neutral' ? 'bg-yellow-100 scale-110' : 'opacity-50'}`}
                >
                  <Meh size={64} className="text-yellow-600" />
                  <span className="font-bold text-yellow-700">Обычно</span>
                </button>
                <button 
                  onClick={() => setMood('bad')}
                  className={`flex flex-col items-center gap-3 p-4 rounded-3xl transition-all ${mood === 'bad' ? 'bg-red-100 scale-110' : 'opacity-50'}`}
                >
                  <Frown size={64} className="text-red-600" />
                  <span className="font-bold text-red-700">Тяжело</span>
                </button>
              </div>

              {mood && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-brand-50 rounded-3xl border border-brand-100 space-y-3"
                >
                  <p className="text-brand-800 text-center font-serif italic">
                    {mood === 'good' && "Замечательно! Сохраните это состояние."}
                    {mood === 'neutral' && "Это нормально. Помните о своих целях."}
                    {mood === 'bad' && "Это временно. Вы не одиноки, мы рядом."}
                  </p>
                  <button 
                    onClick={() => setView('home')}
                    className="w-full py-3 bg-brand-500 text-white rounded-xl font-bold"
                  >
                    Сохранить в дневник
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {view === 'success' && (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 flex flex-col items-center justify-center text-center space-y-6 h-full"
            >
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <CheckCircle2 size={64} />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold">Оплачено!</h2>
                <p className="text-brand-500">
                  Ждем вас {selectedDate && new Date(selectedDate).toLocaleDateString('ru-RU')} в {selectedTime}
                </p>
              </div>
              <div className="w-full p-4 bg-brand-50 rounded-2xl border border-brand-100 text-left space-y-2">
                <div className="flex items-center gap-2 text-brand-600 font-bold text-sm">
                  <Clock size={16} />
                  <span>Напоминание</span>
                </div>
                <p className="text-xs text-brand-400 leading-relaxed">
                  Мы отправим вам уведомление за 2 часа до начала сессии. Ссылка на онлайн-встречу придет в SMS.
                </p>
              </div>
              <button 
                onClick={resetBooking}
                className="w-full py-4 bg-brand-950 text-white rounded-2xl font-bold"
              >
                На главную
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-brand-100 p-4 flex justify-around items-center z-20">
        <button className="flex flex-col items-center gap-1 text-brand-300">
          <User size={20} />
          <span className="text-[10px] font-bold uppercase">Профиль</span>
        </button>
        <button 
          onClick={() => setView('home')}
          className={`flex flex-col items-center gap-1 ${view === 'home' ? 'text-brand-950' : 'text-brand-300'}`}
        >
          <Heart size={24} fill={view === 'home' ? 'currentColor' : 'none'} />
          <span className="text-[10px] font-bold uppercase">Главная</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-brand-300">
          <MessageCircle size={20} />
          <span className="text-[10px] font-bold uppercase">Чат</span>
        </button>
      </nav>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
