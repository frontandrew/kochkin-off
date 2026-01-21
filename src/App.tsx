
import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  Mail, 
  Send, 
  Code, 
  BarChart3, 
  ShoppingCart, 
  ChevronRight,
  MapPin,
  Mountain,
  Briefcase,
  Layers,
  GraduationCap,
  ArrowRight,
  Globe,
  PieChart
} from 'lucide-react';

import face from './assets/koch-face.jpg';

// --- Types ---
interface MetricProps {
  label: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}

interface JobProps {
  company: string;
  period: string;
  role: string;
  description: string;
  achievements: string[];
  metrics: { label: string; value: string }[];
}

// --- Helper Components ---

const MetricCard: React.FC<MetricProps> = ({ label, value, description, icon }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
    <div className="flex items-center gap-4 mb-3">
      <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-colors">
        {icon}
      </div>
      <span className="text-3xl font-bold text-slate-800">{value}</span>
    </div>
    <h3 className="font-semibold text-slate-700 mb-1">{label}</h3>
    <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
  </div>
);

const ExperienceItem: React.FC<JobProps> = ({ company, period, role, description, achievements, metrics }) => (
  <div className="relative pl-8 pb-12 last:pb-0 border-l-2 border-emerald-100 last:border-l-0">
    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-white" />
    <div className="mb-1 flex flex-wrap items-center gap-x-4">
      <h3 className="text-xl font-bold text-slate-800">{company}</h3>
      <span className="text-sm font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{period}</span>
    </div>
    <p className="text-emerald-600 font-bold mb-2 uppercase tracking-wide text-sm">{role}</p>
    <p className="text-slate-500 mb-4 italic text-sm">{description}</p>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {metrics.map((m, idx) => (
        <div key={idx} className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/50">
          <div className="text-emerald-700 font-bold text-lg">{m.value}</div>
          <div className="text-slate-500 text-[10px] uppercase tracking-wider font-bold">{m.label}</div>
        </div>
      ))}
    </div>

    <ul className="space-y-3">
      {achievements.map((item, idx) => (
        <li key={idx} className="flex gap-3 text-slate-600 leading-relaxed text-sm md:text-base">
          <ChevronRight className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const SkillBadge: React.FC<{ text: string }> = ({ text }) => (
  <span className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold hover:border-emerald-400 hover:text-emerald-600 transition-all cursor-default shadow-sm">
    {text}
  </span>
);

// --- Main App Component ---

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-black tracking-tighter text-slate-900 uppercase cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            Stanislav<span className="text-emerald-500">.</span>PM
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
            <a href="#about" className="hover:text-emerald-600 transition-colors">Обо мне</a>
            <a href="#results" className="hover:text-emerald-600 transition-colors">Результаты</a>
            <a href="#experience" className="hover:text-emerald-600 transition-colors">Опыт</a>
            <a href="#skills" className="hover:text-emerald-600 transition-colors">Навыки</a>
            <a href="https://t.me/Dnt_worry_be_happy" target="_blank" className="bg-slate-900 text-white px-6 py-2.5 rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-slate-200 flex items-center gap-2">
              <Send className="w-4 h-4" /> Telegram
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6 bg-[radial-gradient(circle_at_20%_20%,_rgba(16,185,129,0.05)_0%,_rgba(255,255,255,0)_50%)] overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Product Manager (E-commerce)
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 leading-[1.1]">
              Создаю <span className="gradient-text">прибыльные</span> продукты 
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-xl leading-relaxed">
              В управлении проектами — 6 лет, до этого 15 лет в продажах (B2B, B2C, B2G). 
              Специализируюсь на стыке e-commerce, маркетинга и глубокой автоматизации.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://t.me/Dnt_worry_be_happy" className="px-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold shadow-xl shadow-emerald-200 hover:bg-emerald-600 hover:-translate-y-1 transition-all flex items-center gap-3">
                <Send className="w-5 h-5" /> Обсудить проект
              </a>
              <div className="flex flex-col justify-center">
                <div className="text-slate-900 font-bold flex items-center gap-2">
                   <MapPin className="w-4 h-4 text-emerald-500" /> Москва
                </div>
                <div className="text-slate-400 text-xs font-medium uppercase tracking-wider">Готов к переезду</div>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 order-1 md:order-2 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-emerald-500/10 rounded-[3rem] -rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
              <img 
                src={face}
                alt="Станислав Кочкин" 
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop";
                }}
                className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-[2.5rem] shadow-2xl relative z-10 border-4 border-white grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Results Section */}
      <section id="results" className="py-24 px-6 bg-white scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Результаты в реальных проектах</h2>
              <p className="text-slate-500 text-lg">Цифры, которые говорят громче слов. Каждый процент — это результат гипотез, тестов и оптимизации.</p>
            </div>
            <div className="bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100 hidden lg:block">
              <div className="text-emerald-600 font-black text-2xl">+237%</div>
              <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Макс. рост выручки канала</div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard 
              icon={<TrendingUp />}
              value="+237%" 
              label="Выручка Email" 
              description="Запуск омниканальных триггерных коммуникаций в Кейс Гуру"
            />
            <MetricCard 
              icon={<ShoppingCart />}
              value="+100%" 
              label="Автоотгрузка" 
              description="Увеличение доли автоотгрузки заказов с 24% до 48% (склады)"
            />
            <MetricCard 
              icon={<BarChart3 />}
              value="+47%" 
              label="CR сайта" 
              description="Редизайн пользовательского пути и воронки в проекте Резерв"
            />
            <MetricCard 
              icon={<Target />}
              value="+20%" 
              label="Рост ROMI" 
              description="Сокращение Time-to-Market лендингов с 8 часов до 20 минут"
            />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-slate-50 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-emerald-400 shadow-xl">
              <Briefcase className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-4xl font-extrabold text-slate-900">Опыт работы</h2>
              <p className="text-slate-500">5 лет и 10 месяцев управления продуктами</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <ExperienceItem 
              company="ООО 'Кейс Гуру'"
              period="2023 — 2025"
              role="Product Manager"
              description="Топ 15 монобрендовых магазинов электроники в РФ (E-commerce)"
              metrics={[
                { label: 'LTV', value: '+32%' },
                { label: 'TTM', value: '-95%' },
                { label: 'Hypothesis', value: 'x2 speed' },
                { label: 'ROMI', value: '+20%' }
              ]}
              achievements={[
                "Спроектировал и внедрил систему лояльности и CJM (выявление узких мест).",
                "Реализовал модуль автоназначения складов, сократив нагрузку на отдел продаж.",
                "Разработал внутренний конструктор лендингов, позволивший собирать страницы под инфлюенсеров в несколько кликов.",
                "Создал модуль A/B тестирования для исправления статистических аномалий в трафике.",
                "Управление кросс-функциональной командой (разработка, аналитика, маркетинг, дизайн)."
              ]}
            />

            <ExperienceItem 
              company="ООО 'Резерв'"
              period="2020 — 2022"
              role="Project Manager (E-commerce)"
              description="Интернет магазины B2B/B2C (E-commerce)"
              metrics={[
                { label: 'CR сайта', value: '+47%' },
                { label: 'Avg Check', value: '+31%' },
                { label: 'Cart Abandon', value: '-26%' },
                { label: 'CAC', value: '-17%' }
              ]}
              achievements={[
                "Произвел полный редизайн пользовательского пути (CJM) и провел десятки А/Б тестов на всех этапах воронки.",
                "Спроектировал и внедрил агрегированную карту ПВЗ, объединившую всех транспортников в одном интерфейсе.",
                "Разработал систему динамических блоков cross-sell и upsell на основе анализа истории покупок.",
                "Внедрил сквозную аналитику и систему событийных email-цепочек на базе UniSender.",
                "Сократил процесс оформления заказа до одного этапа."
              ]}
            />

            <ExperienceItem 
              company="ИП Кочкин (FoodTech Startup)"
              period="2019 — 2020"
              role="Основатель, Product Owner"
              description="Пекарня полного цикла, 60+ SKU"
              metrics={[
                { label: 'Exit', value: 'Успешный' },
                { label: 'Platform', value: 'Wordpress' }
              ]}
              achievements={[
                "Оцифровал цепочку закупка/склад/производство/продажа через Poster POS.",
                "Запустил собственный агрегатор онлайн-заказов и масштабировал его до мультибрендового маркетплейса.",
                "Внедрил цифровую программу лояльности с персонализированными предложениями на базе данных POS.",
                "Разработал регламенты, позволившие делегировать операционку и подготовить бизнес к успешной продаже."
              ]}
            />
          </div>
        </div>
      </section>

      {/* Superpower Section */}
      <section className="py-24 px-6 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-5">
           <Zap className="w-96 h-96" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex items-center gap-3 text-emerald-400 font-bold uppercase tracking-widest text-xs mb-8">
             <Layers className="w-5 h-5" /> Моя суперсила
          </div>
          <blockquote className="text-3xl md:text-5xl font-bold leading-tight mb-12 italic">
            "Отношусь к продукту как к собственному бизнес-проекту. Беру на себя ответственность не только за процесс, но и за <span className="text-emerald-400 underline decoration-wavy underline-offset-8">финальный P&L</span>."
          </blockquote>
          <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
            Мой бэкграунд помогает видеть продукт глазами покупателя и понимать, какие решения действительно приносят прибыль. Я всегда ищу кратчайший путь к результату, не забывая о качестве.
          </p>
        </div>
      </section>

      {/* Skills & Tools Section */}
      <section id="skills" className="py-24 px-6 bg-white scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-12 gap-16">
            <div className="md:col-span-4">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Навыки & Стек</h2>
              <p className="text-slate-500 mb-10 text-lg leading-relaxed">
                Глубокая экспертиза в продуктовой аналитике и управлении полным циклом разработки.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                    <Globe className="text-emerald-600 w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Языки</div>
                    <div className="text-sm text-slate-500">Русский (Родной), English (B1)</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                    <GraduationCap className="text-emerald-600 w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Образование</div>
                    <div className="text-sm text-slate-500">КГУ, Юриспруденция (Высшее, 2009)</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-8 grid sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-black text-xs uppercase tracking-widest text-emerald-600 flex items-center gap-2">
                  <PieChart className="w-4 h-4" /> Management
                </h4>
                <div className="flex flex-wrap gap-2">
                  <SkillBadge text="Product Management" />
                  <SkillBadge text="Product strategy" />
                  <SkillBadge text="Unit-экономика" />
                  <SkillBadge text="Roadmap" />
                  <SkillBadge text="Scrum / Agile" />
                  <SkillBadge text="Управление бэклогом" />
                  <SkillBadge text="P&L Responsibility" />
                  <SkillBadge text="Бизнес-анализ" />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-black text-xs uppercase tracking-widest text-emerald-600 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" /> Growth & Analysis
                </h4>
                <div className="flex flex-wrap gap-2">
                  <SkillBadge text="CustDev" />
                  <SkillBadge text="A/B тесты" />
                  <SkillBadge text="CJM & UX" />
                  <SkillBadge text="Анализ рынка" />
                  <SkillBadge text="SWOT-анализ" />
                  <SkillBadge text="Сквозная аналитика" />
                  <SkillBadge text="SQL" />
                  <SkillBadge text="Продуктовые метрики" />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-black text-xs uppercase tracking-widest text-emerald-600 flex items-center gap-2">
                  <Code className="w-4 h-4" /> Tools & Tech
                </h4>
                <div className="flex flex-wrap gap-2">
                  <SkillBadge text="CDP Mindbox" />
                  <SkillBadge text="1C-Битрикс" />
                  <SkillBadge text="Atlassian Jira" />
                  <SkillBadge text="Confluence" />
                  <SkillBadge text="UniSender" />
                  <SkillBadge text="Wordpress" />
                  <SkillBadge text="Poster POS" />
                  <SkillBadge text="CMS development" />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-black text-xs uppercase tracking-widest text-emerald-600 flex items-center gap-2">
                  <Users className="w-4 h-4" /> Soft Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  <SkillBadge text="Аналитическое мышление" />
                  <SkillBadge text="Организаторские навыки" />
                  <SkillBadge text="Деловая коммуникация" />
                  <SkillBadge text="Постановка задач" />
                  <SkillBadge text="Управление ожиданиями" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-slate-50 border-t border-slate-200 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
           <h2 className="text-3xl font-extrabold text-slate-900 mb-12">Личные интересы</h2>
           <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                 <div className="flex items-center gap-3 mb-6">
                    <Mountain className="text-emerald-500 w-8 h-8" />
                    <h3 className="text-xl font-bold">Хобби & Спорт</h3>
                 </div>
                 <ul className="space-y-4 text-slate-600 font-medium">
                    <li className="flex items-center gap-3">
                       <ArrowRight className="w-4 h-4 text-emerald-400" /> Пеший и водный туризм
                    </li>
                    <li className="flex items-center gap-3">
                       <ArrowRight className="w-4 h-4 text-emerald-400" /> Скалолазание
                    </li>
                    <li className="flex items-center gap-3">
                       <ArrowRight className="w-4 h-4 text-emerald-400" /> В 2017 году поднялся на Эльбрус
                    </li>
                    <li className="flex items-center gap-3">
                       <ArrowRight className="w-4 h-4 text-emerald-400" /> Регулярные занятия спортом
                    </li>
                    <li className="flex items-center gap-3">
                       <ArrowRight className="w-4 h-4 text-emerald-400" /> Без вредных привычек
                    </li>
                 </ul>
              </div>
              <div className="flex flex-col justify-center space-y-8">
                 <div className="p-6 bg-emerald-500 text-white rounded-3xl shadow-xl shadow-emerald-200">
                    <div className="text-xs uppercase tracking-widest font-black mb-2 opacity-80">Проживание</div>
                    <div className="text-2xl font-bold">Москва</div>
                    <div className="mt-4 text-sm font-medium">Готов к редким командировкам и переезду</div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 bg-white border border-slate-200 rounded-3xl text-center">
                       <div className="text-slate-400 text-[10px] font-bold uppercase mb-1">Стаж PM</div>
                       <div className="text-2xl font-black text-slate-900">6 лет</div>
                    </div>
                    <div className="p-6 bg-white border border-slate-200 rounded-3xl text-center">
                       <div className="text-slate-400 text-[10px] font-bold uppercase mb-1">Стаж Sales</div>
                       <div className="text-2xl font-black text-slate-900">15 лет</div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Footer / CTA Section */}
      <footer className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block p-4 bg-emerald-500/10 rounded-full mb-8">
             <Send className="w-12 h-12 text-emerald-500" />
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8">Сделаем продукт лучше?</h2>
          <p className="text-slate-400 mb-12 text-xl max-w-2xl mx-auto">
            Ищу интересные вызовы в E-commerce проектах. Давайте свяжемся и обсудим, как мои навыки могут усилить ваш бизнес.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a 
              href="https://t.me/Dnt_worry_be_happy" 
              className="px-10 py-5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold transition-all flex items-center gap-3 text-lg shadow-2xl shadow-emerald-900/40"
            >
              <Send className="w-6 h-6" /> Написать в Telegram
            </a>
            <a 
              href="mailto:im.st.kochkin@gmail.com" 
              className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold transition-all flex items-center gap-3 text-lg border border-white/10"
            >
              <Mail className="w-6 h-6" /> im.st.kochkin@gmail.com
            </a>
          </div>
          
          <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 text-sm">
            <div className="font-bold tracking-tighter text-white">KOCHKIN<span className="text-emerald-500">.</span>PM</div>
            <p>© 2025 Станислав Кочкин. Все права защищены.</p>
            <div className="flex gap-6">
              <span className="flex items-center gap-2"><MapPin className="w-3 h-3" /> Москва</span>
              <span className="flex items-center gap-2"><Globe className="w-3 h-3" /> EN/RU</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
