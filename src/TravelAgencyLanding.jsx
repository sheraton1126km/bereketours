import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Instagram,
  Menu,
  MessageCircle,
  Star,
  X,
} from 'lucide-react';

const logoSrc = '/logo.png';

const WHATSAPP_URL = 'https://wa.me/77713371284';
const INSTAGRAM_URL =
  'https://www.instagram.com/bereke.tours?igsh=MWNta2NkeXRuYXkzYw%3D%3D&utm_source=qr';
const PHONE_DISPLAY = '+7 771 337 1284';
const PHONE_TEL = '+77713371284';
const EMAIL = 'travel.bereke@mail.ru';

const NAV_LINKS = [
  { label: 'Главная', href: '#home' },
  { label: 'Направления', href: '#destinations' },
  { label: 'Преимущества', href: '#benefits' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Контакты', href: '#contacts' },
];

const DESTINATIONS = [
  {
    name: 'Турция',
    tagline: 'Пляж и закат на побережье',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85',
    wide: true,
  },
  {
    name: 'Египет',
    tagline: 'Золотые закаты Красного моря',
    image:
      'https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&w=1200&q=85',
    wide: false,
  },
  {
    name: 'ОАЭ',
    tagline: 'Арабская роскошь нового уровня',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    wide: false,
  },
  {
    name: 'Таиланд',
    tagline: 'Острова Пхи Пхи',
    image:
      'https://images.unsplash.com/photo-1655921779872-6e7d3b34cfb1?auto=format&fit=crop&w=1800&q=85',
    wide: true,
  },
  {
    name: 'Вьетнам',
    tagline: 'Гармония природы и комфорта',
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=85',
    wide: false,
  },
  {
    name: 'Европа',
    tagline: 'Париж и Эйфелева башня',
    image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85',
    wide: false,
  },
  {
    name: 'Мальдивы',
    tagline: 'Голубая лагуна, белый песок и бунгало на воде',
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1800&q=85',
    wide: true,
  },
];

const BENEFITS = [
  {
    title: 'Индивидуальный подбор тура',
    text: 'Маршрут, отель и ритм отдыха — под ваши даты, настроение и ожидания.',
  },
  {
    title: 'Поддержка туристов 24/7',
    text: 'На связи до, во время и после поездки — без ожидания и формальностей.',
  },
  {
    title: 'Проверенные партнеры',
    text: 'Работаем только с отелями и операторами, которым доверяем лично.',
  },
  {
    title: 'Лучшие отели',
    text: 'От бутик-резиденций до мировых брендов — только проверенный уровень.',
  },
  {
    title: 'Удобная оплата',
    text: 'Прозрачные условия и комфортные способы оплаты без лишней бюрократии.',
  },
  {
    title: 'Помощь с документами',
    text: 'Визы, страховки, трансферы — берём организацию на себя.',
  },
];

const STATS = [
  { value: 5000, suffix: '+', label: 'счастливых туристов' },
  { value: 50, suffix: '+', label: 'стран' },
  { value: 10, suffix: '+', label: 'лет опыта' },
  { value: 95, suffix: '%', label: 'клиентов возвращаются' },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Оставляете заявку в WhatsApp',
    text: 'Расскажите о желаемых датах, настроении и предпочтениях по отдыху.',
  },
  {
    step: '02',
    title: 'Получаете персональный подбор',
    text: 'Подготовим варианты, достойные вашего времени и ожиданий.',
  },
  {
    step: '03',
    title: 'Отправляетесь в путешествие',
    text: 'Всё организовано — вам остаётся наслаждаться каждым моментом.',
  },
];

const GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=85',
    tall: true,
    alt: 'Средиземноморский закат',
  },
  {
    src: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=900&q=85',
    tall: false,
    alt: 'Яхта в море',
  },
  {
    src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=85',
    tall: false,
    alt: 'Премиальный отель',
  },
  {
    src: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=85',
    tall: true,
    alt: 'Европейский город',
  },
  {
    src: 'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=900&q=85',
    tall: true,
    alt: 'Таиланд, тропический пляж',
  },
  {
    src: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=900&q=85',
    tall: false,
    alt: 'Таиланд, храмы Бангкока',
  },
  {
    src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85',
    tall: true,
    alt: 'Бассейн с видом на море',
  },
  {
    src: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=900&q=85',
    tall: false,
    alt: 'Терраса у моря',
  },
  {
    src: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85',
    tall: false,
    alt: 'Путешествие на самолёте',
  },
  {
    src: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=900&q=85',
    tall: true,
    alt: 'Курортный закат',
  },
];

const REVIEWS = [
  {
    name: 'Айгуль Нурланова',
    initials: 'АН',
    text: 'Организовали семейный отдых в ОАЭ без единой заминки. Отель превзошёл ожидания, а поддержка в WhatsApp — на высшем уровне.',
    rating: 5,
  },
  {
    name: 'Дмитрий Касымов',
    initials: 'ДК',
    text: 'Впервые обратился за туром в Европу — получил персональную подборку с отелями, о которых мечтал. Обязательно вернусь.',
    rating: 5,
  },
  {
    name: 'Мадина Сейтова',
    initials: 'МС',
    text: 'Bereke Tours — это не просто бронирование, а ощущение, что за вами ухаживают. Таиланд был идеален от начала до конца.',
    rating: 5,
  },
];

const FAQ_ITEMS = [
  {
    q: 'Как подобрать тур?',
    a: 'Напишите нам в WhatsApp — уточним даты, предпочтения и формат отдыха. В течение суток подготовим персональные варианты.',
  },
  {
    q: 'Какие документы нужны?',
    a: 'Зависит от направления: загранпаспорт, виза при необходимости, страховка. Мы подскажем полный список и поможем с оформлением.',
  },
  {
    q: 'Можно ли оформить тур дистанционно?',
    a: 'Да. Весь процесс — от подбора до оплаты — доступен онлайн из любого города Казахстана.',
  },
  {
    q: 'Какие направления самые популярные?',
    a: 'Турция, ОАЭ, Египет, Таиланд, Мальдивы и Европа. Мы также организуем индивидуальные маршруты в более 50 стран.',
  },
  {
    q: 'Есть ли поддержка во время отдыха?',
    a: 'Да, наша команда на связи 24/7 на протяжении всей поездки.',
  },
  {
    q: 'Как происходит бронирование?',
    a: 'После согласования тура вы получаете договор и удобные способы оплаты. Мы сопровождаем вас до момента вылета.',
  },
];

const CTA_IMAGE =
  'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=2000&q=85';

function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );

    root.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return ref;
}

function AnimatedCounter({ target, suffix, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const duration = 2400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [active, target]);

  return (
    <span>
      {count.toLocaleString('ru-RU')}
      {suffix}
    </span>
  );
}

function BrandLogo({ size = 'nav' }) {
  const sizes = {
    nav: 'h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16',
    menu: 'h-11 w-11',
    footer: 'h-20 w-20 sm:h-24 sm:w-24',
  };

  return (
    <img
      src={logoSrc}
      alt="Bereke Tours"
      className={`shrink-0 rounded-full object-cover ring-1 ring-[var(--border)] ${sizes[size]}`}
    />
  );
}

function WhatsAppButton({ children, className = '', variant = 'primary', onClick }) {
  const variants = {
    primary:
      'bg-[var(--accent-primary)] text-white px-8 py-4 text-xs sm:text-sm uppercase tracking-[0.14em]',
    outline:
      'border border-[var(--accent-primary)]/25 text-[var(--accent-primary)] px-8 py-4 text-xs sm:text-sm uppercase tracking-[0.14em] hover:bg-[var(--accent-light)]',
    outlineLight:
      'border border-white/70 text-white px-8 py-4 text-xs sm:text-sm uppercase tracking-[0.14em] hover:bg-white/12',
    sand: 'bg-[var(--accent-secondary)] text-white px-10 py-4 text-xs sm:text-sm uppercase tracking-[0.14em]',
    soft: 'bg-[var(--accent-light)] text-[var(--accent-primary)] px-8 py-4 text-xs sm:text-sm uppercase tracking-[0.12em]',
  };

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`btn-luxury inline-flex items-center justify-center gap-2 rounded-full font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export default function TravelAgencyLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [statsActive, setStatsActive] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const revealRef = useReveal();
  const statsRef = useRef(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <div ref={revealRef} className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translate3d(0, 40px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes menuSlideIn {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes menuItemFade {
          from { opacity: 0; transform: translateX(24px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translate3d(0, 32px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .hero-animate { animation: heroFadeIn 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
        .hero-delay-1 { animation-delay: 0.15s; }
        .hero-delay-2 { animation-delay: 0.3s; }
        .hero-delay-3 { animation-delay: 0.45s; }
        .hero-delay-4 { animation-delay: 0.6s; }
        .reveal {
          opacity: 0;
          transform: translate3d(0, 44px, 0);
          transition: opacity 1s cubic-bezier(0.22, 1, 0.36, 1), transform 1s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal.is-visible { opacity: 1; transform: translate3d(0, 0, 0); }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .image-zoom {
          transition: transform 1.6s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .group:hover .image-zoom { transform: scale(1.08); }
        .dest-card { transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
        .group:hover.dest-card { transform: scale(1.01); }
        .btn-luxury {
          position: relative;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease;
        }
        .btn-luxury:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 12px 32px rgba(15, 76, 129, 0.2); }
        .btn-luxury::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%);
          transform: translateX(-120%);
          transition: transform 0.65s ease;
        }
        .btn-luxury:hover::after { transform: translateX(120%); }
        .navbar-glass {
          background: rgba(252, 250, 247, 0.82);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          box-shadow: 0 4px 24px rgba(15, 76, 129, 0.04);
        }
        .navbar-transparent { background: transparent; border-bottom: 1px solid transparent; }
        .mobile-menu { animation: menuSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .mobile-menu-item { animation: menuItemFade 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards; opacity: 0; }
        .floating-drift { animation: gentleFloat 6s ease-in-out infinite; }
        .glass-card {
          background: rgba(255, 255, 255, 0.65);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--border);
        }
        .faq-panel {
          display: grid;
          transition: grid-template-rows 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
        }
        .faq-open { grid-template-rows: 1fr; opacity: 1; }
        .faq-closed { grid-template-rows: 0fr; opacity: 0; }
        .progress-line {
          background: linear-gradient(90deg, var(--accent-secondary) 0%, var(--accent-secondary) var(--progress, 0%), rgba(214, 140, 90, 0.2) var(--progress, 0%));
        }
      `}</style>

      {/* Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'navbar-glass' : 'navbar-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 md:px-8 lg:px-12">
          <a href="#home" className="flex min-w-0 shrink-0 items-center gap-3 sm:gap-4">
            <BrandLogo size="nav" />
            <span
              className={`hidden font-display text-lg leading-tight tracking-wide sm:block md:text-xl ${
                scrolled ? 'text-[var(--accent-primary)]' : 'text-[var(--accent-primary)]'
              }`}
            >
              Bereke Tours
            </span>
          </a>

          <nav className="hidden items-center gap-8 xl:gap-10 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] font-medium tracking-[0.14em] text-[var(--accent-primary)] uppercase transition-opacity hover:opacity-55"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Bereke Tours"
              className="text-[var(--accent-primary)] transition-transform hover:scale-110"
            >
              <Instagram className="h-5 w-5" strokeWidth={1.5} />
            </a>
            <WhatsAppButton variant="primary" className="!px-6 !py-3">
              Подобрать тур
            </WhatsAppButton>
          </div>

          <button
            type="button"
            className="rounded-full p-2 text-[var(--accent-primary)] lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Открыть меню"
          >
            <Menu className="h-7 w-7" strokeWidth={1.25} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu fixed inset-0 z-[60] bg-[var(--bg-primary)] lg:hidden">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
            <a href="#home" onClick={closeMenu} className="flex items-center gap-3">
              <BrandLogo size="menu" />
              <span className="font-display text-lg text-[var(--accent-primary)]">Bereke Tours</span>
            </a>
            <button type="button" onClick={closeMenu} className="p-2 text-[var(--accent-primary)]" aria-label="Закрыть">
              <X className="h-7 w-7" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-6 pt-10">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="mobile-menu-item border-b border-[var(--border)] py-5 font-display text-3xl text-[var(--accent-primary)]"
                style={{ animationDelay: `${0.08 + i * 0.06}s` }}
              >
                {link.label}
              </a>
            ))}
            <WhatsAppButton variant="sand" className="mobile-menu-item mt-10 w-full" onClick={closeMenu} style={{ animationDelay: '0.5s' }}>
              Подобрать тур
            </WhatsAppButton>
          </nav>
        </div>
      )}

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden bg-[var(--bg-primary)]"
      >
        <div
          className="pointer-events-none absolute -top-32 right-[-10%] h-[min(520px,70vw)] w-[min(520px,70vw)] rounded-full bg-[var(--accent-light)]/90 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[-8%] left-[-5%] h-[min(380px,55vw)] w-[min(380px,55vw)] rounded-full bg-[var(--accent-secondary)]/12 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute top-1/3 left-1/2 h-px w-[min(90%,720px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--accent-secondary)]/35 to-transparent"
          aria-hidden
        />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 py-28 sm:py-32 md:px-8 lg:px-12 lg:py-36">
          <p className="hero-animate mb-5 text-[11px] font-medium tracking-[0.32em] text-[var(--accent-secondary)] uppercase">
            Казахстан · Премиальные путешествия
          </p>
          <h1 className="hero-animate hero-delay-1 font-display max-w-4xl text-[2.35rem] leading-[1.06] font-medium text-[var(--accent-primary)] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Откройте мир вместе с Bereke Tours
          </h1>
          <p className="hero-animate hero-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:mt-8 sm:text-lg md:text-xl">
            Подбираем лучшие путешествия для жителей Казахстана. От пляжного отдыха до
            европейских маршрутов и эксклюзивных курортов.
          </p>
          <div className="hero-animate hero-delay-3 mt-10 flex flex-col gap-4 sm:flex-row sm:gap-5">
            <WhatsAppButton variant="primary">Подобрать тур</WhatsAppButton>
            <WhatsAppButton variant="outline">Получить консультацию</WhatsAppButton>
          </div>
        </div>

        <a
          href="#destinations"
          className="hero-animate hero-delay-4 absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[var(--accent-primary)]/35 transition-colors hover:text-[var(--accent-primary)]"
          aria-label="К направлениям"
        >
          <ChevronDown className="h-8 w-8 animate-bounce" strokeWidth={1} />
        </a>
      </section>

      {/* Destinations */}
      <section id="destinations" className="py-20 sm:py-28 md:py-36 lg:py-44">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
          <div className="reveal mb-14 max-w-2xl md:mb-20 lg:mb-24">
            <p className="text-[11px] font-medium tracking-[0.32em] text-[var(--accent-secondary)] uppercase">
              Направления
            </p>
            <h2 className="font-display mt-4 text-4xl text-[var(--accent-primary)] sm:text-5xl lg:text-6xl">
              Популярные направления
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Каждое направление — отдельная глава вашей истории путешествий.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6">
            {DESTINATIONS.map((dest, i) => (
              <a
                key={dest.name}
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`dest-card reveal group relative overflow-hidden rounded-3xl ${
                  dest.wide ? 'md:col-span-2 md:min-h-[420px]' : 'min-h-[360px] md:min-h-[480px]'
                } ${i % 2 === 1 ? 'reveal-delay-1' : ''}`}
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="image-zoom absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[var(--accent-primary)]/20 transition-colors duration-700 group-hover:bg-[var(--accent-primary)]/45" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 lg:p-14">
                  <p className="translate-y-3 text-[11px] tracking-[0.28em] text-[var(--accent-light)] uppercase opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                    {dest.tagline}
                  </p>
                  <h3 className="font-display mt-2 text-4xl text-white sm:text-5xl lg:text-6xl">
                    {dest.name}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="bg-[var(--bg-secondary)] py-20 sm:py-28 md:py-36">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
          <div className="reveal mx-auto mb-16 max-w-2xl text-center md:mb-24">
            <p className="text-[11px] font-medium tracking-[0.32em] text-[var(--accent-secondary)] uppercase">
              Преимущества
            </p>
            <h2 className="font-display mt-4 text-4xl text-[var(--accent-primary)] sm:text-5xl lg:text-6xl">
              Сервис, которому доверяют
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {BENEFITS.map((item, i) => (
              <article
                key={item.title}
                className={`reveal rounded-3xl bg-[var(--bg-primary)] p-8 transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(15,76,129,0.08)] sm:p-10 md:p-12 ${
                  i % 3 === 1 ? 'reveal-delay-1' : i % 3 === 2 ? 'reveal-delay-2' : ''
                }`}
              >
                <div className="mb-6 h-px w-10 bg-[var(--accent-secondary)]" />
                <h3 className="font-display text-2xl text-[var(--accent-primary)] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        ref={statsRef}
        className="relative overflow-hidden bg-[var(--accent-primary)] py-20 sm:py-28"
      >
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-2 gap-10 px-5 sm:gap-12 md:px-8 lg:grid-cols-4 lg:gap-8 lg:px-12">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`reveal text-center ${i === 1 ? 'reveal-delay-1' : i === 2 ? 'reveal-delay-2' : i === 3 ? 'reveal-delay-3' : ''}`}
            >
              <p className="font-display text-4xl text-[var(--accent-secondary)] sm:text-5xl lg:text-6xl">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} active={statsActive} />
              </p>
              <p className="mt-3 text-xs tracking-[0.12em] text-white/70 uppercase sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 sm:py-28 md:py-36 lg:py-44">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
          <div className="reveal mb-16 max-w-xl md:mb-24">
            <p className="text-[11px] font-medium tracking-[0.32em] text-[var(--accent-secondary)] uppercase">
              Процесс
            </p>
            <h2 className="font-display mt-4 text-4xl text-[var(--accent-primary)] sm:text-5xl lg:text-6xl">
              Как мы работаем
            </h2>
          </div>

          <div className="relative">
            <div
              className="progress-line absolute top-8 right-[16.66%] left-[16.66%] hidden h-0.5 md:block"
              style={{ '--progress': '100%' }}
              aria-hidden
            />
            <div className="grid gap-14 md:grid-cols-3 md:gap-10 lg:gap-12">
              {PROCESS_STEPS.map((step, i) => (
                <div
                  key={step.step}
                  className={`reveal relative ${i === 1 ? 'reveal-delay-1' : i === 2 ? 'reveal-delay-2' : ''}`}
                >
                  <div className="mb-8 flex items-center gap-4">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[var(--accent-secondary)] bg-[var(--bg-primary)] font-display text-xl text-[var(--accent-primary)] shadow-sm">
                      {step.step}
                    </span>
                    {i < 2 && (
                      <div className="hidden h-px flex-1 bg-[var(--accent-secondary)]/30 md:block lg:hidden" />
                    )}
                  </div>
                  <h3 className="font-display text-2xl text-[var(--accent-primary)] sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-[var(--accent-light)]/40 py-20 sm:py-28 md:py-36">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
          <div className="reveal mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.32em] text-[var(--accent-secondary)] uppercase">
                Вдохновение
              </p>
              <h2 className="font-display mt-4 text-4xl text-[var(--accent-primary)] sm:text-5xl lg:text-6xl">
                Галерея вдохновения
              </h2>
            </div>
            <p className="max-w-md text-[var(--text-secondary)]">
              Средиземноморье, яхты, европейские террасы и закаты — мир, который ждёт вас.
            </p>
          </div>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
            {GALLERY.map((item, i) => (
              <div
                key={item.src}
                className={`reveal group mb-4 break-inside-avoid overflow-hidden rounded-2xl lg:mb-5 ${
                  i % 3 === 1 ? 'reveal-delay-1' : i % 3 === 2 ? 'reveal-delay-2' : ''
                }`}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="image-zoom w-full object-cover"
                    style={{ minHeight: item.tall ? '380px' : '260px' }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[var(--accent-primary)]/0 transition-colors duration-700 group-hover:bg-[var(--accent-primary)]/15" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-20 sm:py-28 md:py-36 lg:py-44">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">
          <div className="reveal mx-auto mb-16 max-w-2xl text-center md:mb-24">
            <p className="text-[11px] font-medium tracking-[0.32em] text-[var(--accent-secondary)] uppercase">
              Отзывы
            </p>
            <h2 className="font-display mt-4 text-4xl text-[var(--accent-primary)] sm:text-5xl lg:text-6xl">
              Голоса наших гостей
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
            {REVIEWS.map((review, i) => (
              <article
                key={review.name}
                className={`reveal flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--bg-secondary)] p-8 shadow-[0_8px_40px_rgba(15,76,129,0.04)] sm:p-10 ${
                  i === 1 ? 'reveal-delay-1' : i === 2 ? 'reveal-delay-2' : ''
                }`}
              >
                <div className="flex gap-1 text-[var(--accent-secondary)]">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-8 flex-1 text-lg leading-relaxed text-[var(--text-primary)]">
                  «{review.text}»
                </p>
                <div className="mt-10 flex items-center gap-4 border-t border-[var(--border)] pt-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-light)] text-sm font-semibold text-[var(--accent-primary)]">
                    {review.initials}
                  </div>
                  <p className="font-medium text-[var(--accent-primary)]">{review.name}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[var(--bg-secondary)] py-20 sm:py-28 md:py-36">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className="reveal mb-12 text-center md:mb-16">
            <p className="text-[11px] font-medium tracking-[0.32em] text-[var(--accent-secondary)] uppercase">
              FAQ
            </p>
            <h2 className="font-display mt-4 text-4xl text-[var(--accent-primary)] sm:text-5xl">
              Частые вопросы
            </h2>
          </div>

          <div className="divide-y divide-[var(--border)] rounded-3xl border border-[var(--border)] bg-[var(--bg-primary)] px-6 sm:px-8">
            {FAQ_ITEMS.map((item, i) => (
              <div key={item.q} className="reveal">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 py-7 text-left"
                >
                  <span className="font-display text-xl text-[var(--accent-primary)] sm:text-2xl">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--accent-secondary)] transition-transform duration-500 ${
                      openFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div className={`faq-panel overflow-hidden ${openFaq === i ? 'faq-open pb-7' : 'faq-closed'}`}>
                  <p className="min-h-0 overflow-hidden leading-relaxed text-[var(--text-secondary)]">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 md:px-8 md:py-28 lg:px-12">
        <div className="reveal relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem]">
          <img src={CTA_IMAGE} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[var(--accent-primary)]/70" />
          <div className="relative px-6 py-16 text-center sm:px-12 sm:py-20 md:py-28">
            <h2 className="font-display text-3xl text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Ваше следующее путешествие начинается здесь
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-white/85 sm:text-lg">
              Напишите нам в WhatsApp и получите персональную консультацию.
            </p>
            <WhatsAppButton variant="sand" className="mt-10">
              <MessageCircle className="h-5 w-5" />
              Написать в WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* Floating */}
      <div className="fixed right-4 bottom-5 z-50 flex flex-col gap-3 sm:right-6 sm:bottom-8">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="floating-drift flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--accent-primary)] shadow-lg transition-transform hover:scale-105 sm:h-14 sm:w-14"
        >
          <Instagram className="h-5 w-5" strokeWidth={1.5} />
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-secondary)] text-white shadow-lg transition-transform hover:scale-105 sm:h-14 sm:w-14"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>

      {/* Footer */}
      <footer id="contacts" className="border-t border-[var(--border)] bg-[var(--bg-secondary)] pb-28 md:pb-16">
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <BrandLogo size="footer" />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
                Bereke Tours — турагентство из Казахстана. Подбираем путешествия с
                безупречным сервисом: от пляжного отдыха до эксклюзивных курортов и
                европейских маршрутов.
              </p>
            </div>

            <div className="lg:col-span-3">
              <p className="text-[11px] font-medium tracking-[0.28em] text-[var(--accent-secondary)] uppercase">
                Контакты
              </p>
              <ul className="mt-6 space-y-4">
                <li>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="text-[var(--accent-primary)] transition-opacity hover:opacity-65"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-[var(--accent-primary)] transition-opacity hover:opacity-65"
                  >
                    {EMAIL}
                  </a>
                </li>
                <li className="flex gap-4 pt-2">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent-primary)] transition-opacity hover:opacity-65"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5" strokeWidth={1.5} />
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent-primary)] transition-opacity hover:opacity-65"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <p className="text-[11px] font-medium tracking-[0.28em] text-[var(--accent-secondary)] uppercase">
                Навигация
              </p>
              <nav className="mt-6 grid grid-cols-2 gap-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <p className="mt-14 border-t border-[var(--border)] pt-8 text-center text-sm text-[var(--text-secondary)] md:text-left">
            © 2026 Bereke Tours. Все права защищены.
          </p>
        </div>
      </footer>
    </div>
  );
}
