import { useState, useEffect, useRef } from 'react'
import {
  Layers,
  Menu,
  X,
  Anchor,
  Shield,
  Zap,
  Ruler,
  Ship,
  Check,
  Star,
  ChevronDown,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Wrench,
  ClipboardCheck,
} from 'lucide-react'

const NAV_LINKS = [
  { label: 'Преимущества', href: '#features' },
  { label: 'Как работаем', href: '#how' },
  { label: 'Цены', href: '#pricing' },
  { label: 'Отзывы', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
]

const FEATURES = [
  {
    icon: Ship,
    title: 'Специфика судов',
    desc: 'Леса проектируются под геометрию трюмов и палуб любого типа судов.',
  },
  {
    icon: Shield,
    title: 'Безопасность',
    desc: 'Сертифицированные материалы и крепления, соответствие морским нормам.',
  },
  {
    icon: Zap,
    title: 'Быстрый монтаж',
    desc: 'Модульная система позволяет собирать и разбирать конструкции за дни.',
  },
  {
    icon: Ruler,
    title: 'Любая высота',
    desc: 'Адаптируем под высоту помещений от трюма до надстройки.',
  },
  {
    icon: Anchor,
    title: 'Крепление без сверления',
    desc: 'Системы фиксации, не нарушающие корпус и изоляцию судна.',
  },
  {
    icon: Wrench,
    title: 'Сервис и аренда',
    desc: 'Доставка, монтаж, демонтаж и долгосрочная аренда под проект.',
  },
]

const STATS = [
  { value: 150, suffix: '+', label: 'Проектов на судах' },
  { value: 12, suffix: 'K', label: 'м² смонтированных лесов' },
  { value: 98, suffix: '%', label: 'Клиентов рекомендуют' },
  { value: 24, suffix: '/7', label: 'Поддержка на объекте' },
]

const STEPS = [
  {
    num: 1,
    icon: ClipboardCheck,
    title: 'Замер и проект',
    desc: 'Выезд на судно, обмер помещений и разработка 3D-схемы лесов под вашу задачу.',
  },
  {
    num: 2,
    icon: Wrench,
    title: 'Изготовление и доставка',
    desc: 'Производство модулей на заводе и доставка на объект в оговорённые сроки.',
  },
  {
    num: 3,
    icon: Layers,
    title: 'Монтаж и сдача',
    desc: 'Установка лесов на судне, инструктаж и подписание акта приёма-передачи.',
  },
]

const TESTIMONIALS = [
  { name: 'Алексей Морозов', role: 'Главный механик, Судоремонтный завод', quote: 'Работали в трюмах балкера — леса встали без лишней возни, всё по чертежам. Рекомендую.', initials: 'АМ', rating: 5 },
  { name: 'Дмитрий Волков', role: 'Директор по производству', quote: 'Сроки соблюдены, монтаж за неделю. Безопасность на высшем уровне, проверяли сами.', initials: 'ДВ', rating: 5 },
  { name: 'Ольга Козлова', role: 'Инженер-сметчик', quote: 'Прозрачное ценообразование и гибкие тарифы под длительные контракты. Удобно планировать бюджет.', initials: 'ОК', rating: 5 },
]

const PRICING_PLANS = [
  {
    name: 'Базовый',
    desc: 'Разовые работы в одном помещении',
    monthly: 120000,
    yearly: 115000,
    features: ['Обмер и расчёт', 'До 50 м² лесов', 'Монтаж до 5 дней', 'Гарантия 12 мес'],
    popular: false,
  },
  {
    name: 'Про',
    desc: 'Несколько зон или палуб',
    monthly: 280000,
    yearly: 265000,
    features: ['Всё из Базового', 'До 200 м² лесов', 'Приоритетный монтаж', 'Выезд инженера', 'Гарантия 24 мес'],
    popular: true,
  },
  {
    name: 'Энтерпрайз',
    desc: 'Полное судно или флот',
    monthly: 550000,
    yearly: 520000,
    features: ['Всё из Про', 'Без ограничения площади', 'Выделенный менеджер', 'Круглосуточная поддержка', 'Страхование рисков'],
    popular: false,
  },
]

const FAQ_ITEMS = [
  { q: 'Под какие типы судов подходят леса?', a: 'Под любые: грузовые, пассажирские, военные, плавдоки. Геометрия и крепления подбираются под конкретное судно и помещение.' },
  { q: 'Нужно ли сверлить корпус?', a: 'В большинстве случаев нет. Используем распорные и клиновые системы, крепление к балкам и существующим конструкциям по согласованию с заказчиком.' },
  { q: 'Какой срок монтажа?', a: 'От 3 до 14 дней в зависимости от объёма и сложности. Для типовых трюмов часто укладываемся в 5–7 дней.' },
  { q: 'Есть ли аренда?', a: 'Да. Предлагаем аренду с монтажом и демонтажем под срок вашего ремонта или реконструкции.' },
  { q: 'Соответствие нормам?', a: 'Материалы и конструкции соответствуют требованиям морского регистра и правилам охраны труда при работах на высоте.' },
  { q: 'Работаете по всей России?', a: 'Да. Выезжаем в любой порт и на судоремонтные предприятия. Стоимость доставки рассчитывается отдельно.' },
]

const FOOTER_LINKS = {
  Услуги: [
    { label: 'Проектирование', href: '#' },
    { label: 'Монтаж лесов', href: '#' },
    { label: 'Аренда', href: '#' },
    { label: 'Сервис', href: '#' },
  ],
  Отрасли: [
    { label: 'Судоремонт', href: '#' },
    { label: 'Судостроение', href: '#' },
    { label: 'Оффшор', href: '#' },
  ],
  Компания: [
    { label: 'О нас', href: '#' },
    { label: 'Проекты', href: '#' },
    { label: 'Вакансии', href: '#' },
    { label: 'Контакты', href: '#' },
  ],
  Документы: [
    { label: 'Сертификаты', href: '#' },
    { label: 'Лицензии', href: '#' },
    { label: 'Договор', href: '#' },
  ],
}

function useScrollTrigger(threshold = 0.1) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, visible]
}

function AnimatedCounter({ value, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!visible) return
    const start = Date.now()
    const step = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      setCount(Math.floor(progress * value))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [visible, value, duration])
  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [yearly, setYearly] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const [email, setEmail] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [heroRef, heroVisible] = useScrollTrigger(0.2)
  const [featRef, featVisible] = useScrollTrigger(0.1)
  const [statsRef, statsVisible] = useScrollTrigger(0.2)
  const [howRef, howVisible] = useScrollTrigger(0.15)
  const [testRef, testVisible] = useScrollTrigger(0.1)
  const [pricingRef, pricingVisible] = useScrollTrigger(0.1)
  const [faqRef, faqVisible] = useScrollTrigger(0.1)
  const [ctaRef, ctaVisible] = useScrollTrigger(0.2)

  const scrollTo = (href) => {
    const id = href.slice(1)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const formatPrice = (n) => {
    if (n >= 1000) return `${(n / 1000).toFixed(0)} тыс`
    return n
  }

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -20px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-40px, -30px); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
        @keyframes grid-move {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-float1 { animation: float1 15s ease-in-out infinite; }
        .animate-float2 { animation: float2 18s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 4s ease-in-out infinite; }
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
        .delay-4 { animation-delay: 0.4s; }
        .scroll-reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .scroll-reveal.visible { opacity: 1; transform: translateY(0); }
        .btn-glow:hover { transform: scale(1.05); box-shadow: 0 0 30px rgba(245, 158, 11, 0.4); }
        .card-hover:hover { transform: scale(1.03) translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.08); }
        .accordion-content { max-height: 0; overflow: hidden; transition: max-height 0.4s ease; }
        .accordion-content.open { max-height: 500px; }
        .chevron-open { transform: rotate(180deg); }
      `}</style>

      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#08080f]/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-white font-bold text-lg">
            <Layers className="w-7 h-7 text-amber-400" />
            <span>МорскиеЛеса</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-slate-300 hover:text-white text-sm font-medium transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="hidden md:block">
            <a
              href="#pricing"
              onClick={(e) => { e.preventDefault(); scrollTo('#pricing'); }}
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold text-sm transition-transform hover:scale-105 hover:shadow-lg hover:shadow-amber-500/25"
            >
              Получить расчёт
            </a>
          </div>
          <button
            className="md:hidden p-2 text-white min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Меню"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
        {menuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-[#08080f]/95 backdrop-blur-xl border-b border-white/10 py-4 px-4 animate-fade-in-up">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left py-3 text-slate-300 hover:text-white font-medium"
              >
                {link.label}
              </button>
            ))}
            <a
              href="#pricing"
              onClick={(e) => { e.preventDefault(); scrollTo('#pricing'); }}
              className="mt-2 block text-center py-3 rounded-lg bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold"
            >
              Получить расчёт
            </a>
          </div>
        )}
      </header>

      <main className="pt-16">
        {/* Hero */}
        <section
          ref={heroRef}
          className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(245,158,11,0.15),transparent),radial-gradient(ellipse_60%_40%_at_80%_50%,rgba(6,182,212,0.1),transparent)]" />
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl animate-float1" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-float2" />
          <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl animate-pulse-glow" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h1
              className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 ${
                heroVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
            >
              <span className="text-white">Строительные леса </span>
              <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-cyan-400 bg-clip-text text-transparent">
                внутри корабля
              </span>
            </h1>
            <p
              className={`text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 ${
                heroVisible ? 'animate-fade-in-up delay-1' : 'opacity-0'
              }`}
            >
              Проектирование, поставка и монтаж лесов в трюмах, на палубах и в надстройках. Безопасно. Быстро. Под ключ.
            </p>
            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center ${
                heroVisible ? 'animate-fade-in-up delay-2' : 'opacity-0'
              }`}
            >
              <a
                href="#pricing"
                onClick={(e) => { e.preventDefault(); scrollTo('#pricing'); }}
                className="btn-glow inline-flex items-center justify-center min-h-[48px] px-8 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold text-base"
              >
                Получить расчёт
              </a>
              <a
                href="#how"
                onClick={(e) => { e.preventDefault(); scrollTo('#how'); }}
                className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-colors"
              >
                Как мы работаем
              </a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24 sm:py-32 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={featRef} className={`scroll-reveal ${featVisible ? 'visible' : ''} text-center mb-16`}>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Почему мы</h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">Решения под специфику судовой среды и жёсткие сроки</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((item, i) => (
                <div
                  key={i}
                  className={`scroll-reveal ${featVisible ? 'visible' : ''} card-hover rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-cyan-500/20 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section ref={statsRef} className="py-20 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className={`scroll-reveal ${statsVisible ? 'visible' : ''} grid grid-cols-2 lg:grid-cols-4 gap-8`}>
              {STATS.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-amber-400 to-cyan-400 bg-clip-text text-transparent">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-slate-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="py-24 sm:py-32 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={howRef} className={`scroll-reveal ${howVisible ? 'visible' : ''} text-center mb-16`}>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Как это работает</h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">Три шага от заявки до сдачи объекта</p>
            </div>
            <div className={`scroll-reveal ${howVisible ? 'visible' : ''} flex flex-col lg:flex-row gap-8 lg:gap-4 items-stretch justify-between`}>
              {STEPS.map((step, i) => (
                <div key={step.num} className="flex-1 flex flex-col items-center text-center relative">
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-amber-500/50 to-transparent" />
                  )}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xl mb-4 shadow-lg shadow-amber-500/20">
                    {step.num}
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                    <step.icon className="w-7 h-7 text-amber-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-24 sm:py-32 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={testRef} className={`scroll-reveal ${testVisible ? 'visible' : ''} text-center mb-12`}>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Отзывы заказчиков</h2>
              <p className="text-slate-400 text-lg">Что говорят те, кто уже работал с нами</p>
            </div>
            <div className={`scroll-reveal ${testVisible ? 'visible' : ''} grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0`}>
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={i}
                  className="card-hover flex-shrink-0 w-full min-w-[280px] md:min-w-0 rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/30 to-cyan-500/30 flex items-center justify-center text-white font-bold">
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{t.name}</p>
                      <p className="text-slate-400 text-sm">{t.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm">&ldquo;{t.quote}&rdquo;</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 sm:py-32 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={pricingRef} className={`scroll-reveal ${pricingVisible ? 'visible' : ''} text-center mb-12`}>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Тарифы</h2>
              <p className="text-slate-400 text-lg mb-8">Выберите объём работ под ваш проект</p>
              <div className="inline-flex items-center gap-3 p-1 rounded-xl bg-white/5 border border-white/10">
                <button
                  onClick={() => setYearly(false)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors min-h-[44px] ${
                    !yearly ? 'bg-gradient-to-r from-amber-500 to-cyan-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Месяц
                </button>
                <button
                  onClick={() => setYearly(true)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors min-h-[44px] ${
                    yearly ? 'bg-gradient-to-r from-amber-500 to-cyan-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Год (скидка 5%)
                </button>
              </div>
            </div>
            <div className={`scroll-reveal ${pricingVisible ? 'visible' : ''} grid grid-cols-1 md:grid-cols-3 gap-6 mt-10`}>
              {PRICING_PLANS.map((plan, i) => {
                const price = yearly ? plan.yearly : plan.monthly
                const isPopular = plan.popular
                return (
                  <div
                    key={plan.name}
                    className={`relative rounded-2xl p-6 md:p-8 bg-white/5 border backdrop-blur-sm transition-all duration-300 min-h-[320px] flex flex-col ${
                      isPopular ? 'border-amber-500/50 scale-105 md:scale-105 card-hover shadow-xl shadow-amber-500/10' : 'border-white/10 card-hover'
                    }`}
                  >
                    {isPopular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-cyan-500 text-white text-xs font-semibold">
                        Популярный
                      </span>
                    )}
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <p className="text-slate-400 text-sm mt-1">{plan.desc}</p>
                    <div className="mt-4 mb-6">
                      <span className="text-3xl font-bold text-white">{formatPrice(price)}</span>
                      <span className="text-slate-400 text-sm"> ₽ {yearly ? '/ год' : '/ мес'}</span>
                    </div>
                    <ul className="space-y-3 flex-1">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-center gap-2 text-slate-300 text-sm">
                          <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#cta"
                      onClick={(e) => { e.preventDefault(); scrollTo('#cta'); }}
                      className={`mt-6 inline-flex items-center justify-center min-h-[44px] rounded-xl font-semibold text-sm transition-all ${
                        isPopular
                          ? 'bg-gradient-to-r from-amber-500 to-cyan-500 text-white btn-glow'
                          : 'border border-white/20 text-white hover:bg-white/5'
                      }`}
                    >
                      Выбрать
                    </a>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24 sm:py-32 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={faqRef} className={`scroll-reveal ${faqVisible ? 'visible' : ''} text-center mb-12`}>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Частые вопросы</h2>
              <p className="text-slate-400 text-lg">Ответы на типичные запросы</p>
            </div>
            <div className={`scroll-reveal ${faqVisible ? 'visible' : ''} grid grid-cols-1 lg:grid-cols-2 gap-4`}>
              {FAQ_ITEMS.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white/5 border border-white/10 overflow-hidden"
                >
                  <button
                    className="w-full flex items-center justify-between gap-4 p-4 text-left text-white font-medium hover:bg-white/5 transition-colors min-h-[44px]"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {item.q}
                    <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'chevron-open' : ''}`} />
                  </button>
                  <div className={`accordion-content ${openFaq === i ? 'open' : ''}`}>
                    <p className="p-4 pt-0 text-slate-400 text-sm">{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section id="cta" ref={ctaRef} className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-600/30 via-amber-500/20 to-cyan-600/30" />
          <div className="absolute top-0 left-0 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className={`scroll-reveal ${ctaVisible ? 'visible' : ''}`}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                Готовы обсудить проект?
              </h2>
              <p className="text-slate-300 text-lg mb-8">
                Оставьте почту — пришлём расчёт и примеры работ за 24 часа
              </p>
              <form
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@company.com"
                  className="flex-1 min-h-[48px] px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
                <button
                  type="submit"
                  className="btn-glow min-h-[48px] px-6 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold"
                >
                  Отправить
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
              <div className="lg:col-span-1">
                <a href="#" className="flex items-center gap-2 text-white font-bold text-lg mb-4">
                  <Layers className="w-7 h-7 text-amber-400" />
                  МорскиеЛеса
                </a>
                <p className="text-slate-400 text-sm">
                  Строительные леса для судов и морских объектов. Проектирование, монтаж, аренда.
                </p>
                <div className="flex gap-4 mt-6">
                  <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Github"><Github className="w-5 h-5" /></a>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Instagram"><Instagram className="w-5 h-5" /></a>
                </div>
              </div>
              {Object.entries(FOOTER_LINKS).map(([title, links]) => (
                <div key={title}>
                  <h4 className="font-semibold text-white mb-4">{title}</h4>
                  <ul className="space-y-2">
                    {links.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="text-slate-400 hover:text-white text-sm transition-colors">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-12 pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
              © {new Date().getFullYear()} МорскиеЛеса. Все права защищены.
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
