import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import logo from "../assets/HarGhar Logo.png";
import categories, { homeCategorySections } from "../data/categories";

const benefits = [
  {
    title: "Free Delivery",
    detail: "All over India",
    icon: (
      <svg className="h-10 w-10 text-[#0b2b66]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M4 13h24v21H4zM28 20h9l7 8v6H28z" fill="currentColor" />
        <path d="M33 22v7h10" stroke="white" strokeWidth="2" />
        <circle cx="14" cy="36" r="5" fill="#ff7900" stroke="white" strokeWidth="2" />
        <circle cx="36" cy="36" r="5" fill="#ff7900" stroke="white" strokeWidth="2" />
        <path d="M2 19h14M5 24h9M1 29h10" stroke="#ff7900" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Secure Payments",
    detail: "100% safe",
    icon: (
      <svg className="h-10 w-10 text-[#0b2b66]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 4 41 10v12c0 11-7.5 18-17 22C14.5 40 7 33 7 22V10z" fill="currentColor" />
        <path d="m16 24 5.5 5.5L33 18" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Easy Returns",
    detail: "Within 7 days",
    icon: (
      <svg className="h-10 w-10 text-[#0b2b66]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="m24 5 18 10v19L24 44 6 34V15z" fill="currentColor" />
        <path d="m6 15 18 10 18-10M24 25v19M15 10l18 11" stroke="white" strokeWidth="2" />
        <path d="m19 19 5-3 5 3v6h-3v-4h-4v4h-3z" fill="#ff7900" />
      </svg>
    ),
  },
  {
    title: "Customer Support",
    detail: "Here for you",
    icon: (
      <svg className="h-10 w-10 text-[#0b2b66]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M8 25v-3a16 16 0 0 1 32 0v3" stroke="currentColor" strokeWidth="4" />
        <rect x="5" y="23" width="9" height="14" rx="4" fill="currentColor" />
        <rect x="34" y="23" width="9" height="14" rx="4" fill="currentColor" />
        <path d="M38 37c-2 5-7 6-13 6h-3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="19" cy="43" r="2" fill="#ff7900" />
      </svg>
    ),
  },
];

const heroSlides = [
  {
    layout: "classic",
    href: "/shop",
    action: "Start exploring",
    eyebrow: "A little joy for every home",
    title: "Make room for",
    highlight: "good finds.",
    tagline: "Shop Smart · Live Better",
    description: "From daily essentials to fresh finds, discover little things that make home feel more like you.",
    products: ["🎧", "📱", "👟", "🎁", "🧴"],
    topNote: "Find your thing",
    topDetail: "Everyday, made brighter",
    bottomNote: "A home for good finds",
    bottomDetail: "Explore all your favourites",
    colors: {
      accent: "#ff7900",
      accentHover: "#d96200",
      soft: "#fff0df",
      panelStart: "#e8edfb",
      panelEnd: "#fff0dd",
      bagStart: "#ffc56f",
      bagMiddle: "#ff9135",
      bagEnd: "#ef6c0a",
      bagSide: "#c95308",
      bagHandle: "#d56418",
    },
  },
  {
    layout: "fashion",
    href: "/shop?category=Fashion",
    action: "Shop fashion",
    eyebrow: "Style that feels like you",
    title: "Find a little",
    highlight: "everyday style.",
    tagline: "Fresh picks for your day",
    description: "Explore comfortable style, lovely accessories, and fresh finds for whatever the day brings.",
    products: ["👗", "👜", "👟", "🎁", "⌚"],
    topNote: "Make it your style",
    topDetail: "Little details, big joy",
    bottomNote: "Your next favourite",
    bottomDetail: "A fresh look awaits",
    colors: {
      accent: "#d84578",
      accentHover: "#ac2756",
      soft: "#fde8f0",
      panelStart: "#fff1f6",
      panelEnd: "#ffe7ef",
      bagStart: "#ff93b9",
      bagMiddle: "#ed6295",
      bagEnd: "#c84476",
      bagSide: "#a22d5e",
      bagHandle: "#c23a70",
    },
  },
  {
    layout: "home",
    href: "/shop?category=Home%20%26%20Kitchen",
    action: "Explore home",
    eyebrow: "Make yourself at home",
    title: "Little things,",
    highlight: "big comfort.",
    tagline: "Feel-good finds for home",
    description: "Bring a little more warmth to everyday routines with handy finds for your home and kitchen.",
    products: ["🪴", "☕", "🛋️", "🧺", "🕯️"],
    topNote: "Cosy starts here",
    topDetail: "Made for everyday moments",
    bottomNote: "A fresh feel for home",
    bottomDetail: "Find your little upgrade",
    colors: {
      accent: "#1d9a83",
      accentHover: "#147560",
      soft: "#e5f7f2",
      panelStart: "#e8faf5",
      panelEnd: "#e4f0e9",
      bagStart: "#78d6b1",
      bagMiddle: "#3ba985",
      bagEnd: "#1e8067",
      bagSide: "#14614e",
      bagHandle: "#207e65",
    },
  },
  {
    layout: "tech",
    href: "/shop?category=Electronics",
    action: "Explore electronics",
    eyebrow: "Everyday tech, made simple",
    title: "Meet your next",
    highlight: "smart pick.",
    tagline: "Little upgrades, everyday",
    description: "Browse handy electronics and accessories for work, play, and everything in between.",
    products: ["🎧", "⌚", "📱", "💻", "🕹️"],
    topNote: "Ready for everyday",
    topDetail: "Useful little upgrades",
    bottomNote: "Find your next gadget",
    bottomDetail: "Explore electronics",
    colors: {
      accent: "#4464d8",
      accentHover: "#2844ae",
      soft: "#e8edff",
      panelStart: "#eaf0ff",
      panelEnd: "#f2f4ff",
      bagStart: "#8ca3ff",
      bagMiddle: "#536bdc",
      bagEnd: "#3546a7",
      bagSide: "#293984",
      bagHandle: "#435ac4",
    },
  },
  {
    layout: "beauty",
    href: "/shop?category=Beauty%20%26%20Care",
    action: "Explore beauty & care",
    eyebrow: "Little rituals, lovely finds",
    title: "A little care,",
    highlight: "just for you.",
    tagline: "Feel-good finds, every day",
    description: "Discover beauty and care essentials to make your everyday routines feel special.",
    products: ["🧴", "💄", "🪞", "🧖", "✨"],
    topNote: "A moment for you",
    topDetail: "Everyday care, your way",
    bottomNote: "Your feel-good edit",
    bottomDetail: "Explore beauty and care",
    colors: {
      accent: "#a550bd",
      accentHover: "#7f319b",
      soft: "#f7eafd",
      panelStart: "#f8edff",
      panelEnd: "#ffedf5",
      bagStart: "#e1a3ed",
      bagMiddle: "#bb70cf",
      bagEnd: "#9d51b0",
      bagSide: "#743985",
      bagHandle: "#9349a7",
    },
  },
  {
    layout: "grocery",
    href: "/shop?category=Grocery%20%26%20Daily%20Needs",
    action: "Shop daily needs",
    eyebrow: "Fresh picks for every day",
    title: "Good things,",
    highlight: "close to home.",
    tagline: "Everyday essentials made easy",
    description: "Browse the little everyday essentials that help keep your home running smoothly.",
    products: ["🍎", "🥖", "🧃", "🥬", "🛒"],
    topNote: "Everyday essentials",
    topDetail: "Your home, well stocked",
    bottomNote: "A little bit of fresh",
    bottomDetail: "Find your daily needs",
    colors: {
      accent: "#70a629",
      accentHover: "#507b1c",
      soft: "#f0f8e4",
      panelStart: "#f4fae8",
      panelEnd: "#fff8df",
      bagStart: "#c3de78",
      bagMiddle: "#8fb844",
      bagEnd: "#6b932c",
      bagSide: "#4b6f1c",
      bagHandle: "#68912a",
    },
  },
  {
    layout: "toys",
    href: "/shop?category=Toys%20%26%20Baby",
    action: "Explore toys & baby",
    eyebrow: "Big smiles for little moments",
    title: "Make playtime",
    highlight: "a little brighter.",
    tagline: "Little things to spark big fun",
    description: "Find playful toys, thoughtful baby essentials, and new favourites for little ones.",
    products: ["🧸", "🪁", "🧩", "🎈", "🚂"],
    topNote: "Made for little moments",
    topDetail: "Play, learn, and explore",
    bottomNote: "A little joy to unwrap",
    bottomDetail: "Explore toys and baby",
    colors: {
      accent: "#7256d9",
      accentHover: "#4e38aa",
      soft: "#efeaff",
      panelStart: "#f0ebff",
      panelEnd: "#ffeddd",
      bagStart: "#b3a0ff",
      bagMiddle: "#8972e8",
      bagEnd: "#6855c5",
      bagSide: "#51409d",
      bagHandle: "#6652bc",
    },
  },
  {
    layout: "books",
    href: "/shop?category=Books%20%26%20Stationery",
    action: "Find your next read",
    eyebrow: "A fresh page starts here",
    title: "Make space for",
    highlight: "good ideas.",
    tagline: "Pages, plans, and possibilities",
    description: "Explore books and stationery for curious minds, creative plans, and everyday notes.",
    products: ["📚", "✏️", "📓", "📖", "🎨"],
    topNote: "Find your next read",
    topDetail: "Ideas start right here",
    bottomNote: "A little more creative",
    bottomDetail: "Explore books and stationery",
    colors: {
      accent: "#cf8730",
      accentHover: "#9c5e1b",
      soft: "#fbf0df",
      panelStart: "#fff8e9",
      panelEnd: "#edf2ff",
      bagStart: "#f4c274",
      bagMiddle: "#de9b44",
      bagEnd: "#bd7525",
      bagSide: "#8b5118",
      bagHandle: "#a76822",
    },
  },
];

const maxCategoryCardsPerSection = 8;
const categoryCardsPerSlide = 4;

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategorySlides, setActiveCategorySlides] = useState({});
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const slide = heroSlides[activeSlide];
  const categorySections = homeCategorySections.map((section) => ({
    ...section,
    categories: section.categories.slice(0, maxCategoryCardsPerSection),
  })).map((section) => ({
    ...section,
    slides: Array.from(
      { length: Math.ceil(section.categories.length / categoryCardsPerSlide) },
      (_, slideIndex) =>
        section.categories.slice(
          slideIndex * categoryCardsPerSlide,
          (slideIndex + 1) * categoryCardsPerSlide,
        ),
    ),
  }));

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => setPrefersReducedMotion(event.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (isHovered || isFocused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [activeSlide, isFocused, isHovered, prefersReducedMotion]);

  return (
    <div className="flex flex-1 flex-col">
      <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 sm:px-6 lg:px-7">
        <section
          id="shop"
          className="hero-carousel relative py-10 lg:py-12"
          aria-label="Featured collections"
          aria-roledescription="carousel"
          data-layout={slide.layout}
          style={{
            "--hero-accent": slide.colors.accent,
            "--hero-accent-hover": slide.colors.accentHover,
            "--hero-soft": slide.colors.soft,
            "--hero-panel-start": slide.colors.panelStart,
            "--hero-panel-end": slide.colors.panelEnd,
            "--hero-bag-start": slide.colors.bagStart,
            "--hero-bag-middle": slide.colors.bagMiddle,
            "--hero-bag-end": slide.colors.bagEnd,
            "--hero-bag-side": slide.colors.bagSide,
            "--hero-bag-handle": slide.colors.bagHandle,
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
          }}
        >
          <div
            key={activeSlide}
            className="hero-slide grid min-h-[530px] items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-4"
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${activeSlide + 1} of ${heroSlides.length}`}
            aria-live={isHovered || isFocused ? "polite" : "off"}
          >
          <div className="home-copy relative z-10 max-w-2xl">
            <p className="hero-eyebrow mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-[#102858]">
              <svg className="h-5 w-5 text-[#ff7900]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.2 1 4 13h6l-.8 10L20 10h-6z" />
              </svg>
              {slide.eyebrow}
            </p>
            <h1 className="text-5xl font-black leading-[0.98] tracking-[-0.055em] text-[#0b2b66] sm:text-6xl lg:text-[clamp(4rem,6.1vw,6.6rem)]">
              {slide.title}
              <span className="hero-highlight mt-1 block">{slide.highlight}</span>
            </h1>
            <h2 className="mt-4 text-2xl font-bold italic tracking-tight text-[#102858] sm:text-3xl">
              {slide.tagline}
            </h2>
            <p id="about" className="mt-5 max-w-lg text-base leading-7 text-[#43516e] sm:text-lg">
              {slide.description}
            </p>
            <Link
              to={slide.href}
              className="hero-primary mt-7 inline-flex items-center gap-3 rounded-full bg-[#ff7900] px-8 py-4 text-lg font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#ed6900] sm:text-xl"
            >
              <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M2 3h2l2.2 12.2a2 2 0 0 0 2 1.7h9.8a2 2 0 0 0 1.9-1.5L22 7H5.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9.5" cy="20" r="1.5" fill="currentColor" />
                <circle cx="18" cy="20" r="1.5" fill="currentColor" />
              </svg>
              {slide.action}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div
            role="img"
            aria-label="A three-dimensional HARghAR shopping bag surrounded by products from this collection"
            className="hero-art relative mx-auto aspect-[1.16] w-full max-w-[660px] rounded-[2rem]"
          >
            <div className="hero-art-glow" />
            <div className="absolute left-[8%] top-[10%] h-[27%] w-[25%] rounded-xl border-[8px] border-white/80 bg-gradient-to-br from-sky-100 to-indigo-100 shadow-inner" />
            <div className="absolute right-[9%] top-[8%] h-[30%] w-[22%] rounded-xl border-[8px] border-white/80 bg-gradient-to-br from-blue-100 to-white/90 shadow-inner" />
            <div className="absolute bottom-0 h-[25%] w-full bg-white/70" />
            <div className="absolute bottom-[18%] left-[12%] h-[27%] w-4 rounded-full bg-emerald-700/80" />
            <div className="absolute bottom-[31%] left-[3%] h-[16%] w-24 rounded-[100%] bg-emerald-500/75 blur-[1px]" />
            <div className="absolute bottom-[40%] left-[10%] h-[16%] w-24 rotate-[-25deg] rounded-[100%] bg-emerald-600/70" />
            <div className="absolute bottom-[26%] left-[4%] h-[15%] w-20 rotate-[25deg] rounded-[100%] bg-emerald-400/80" />

            <div className="hero-bag-handle absolute left-[39%] top-[14%] h-[18%] w-[30%] rounded-t-[45%] border-[10px] border-b-0 border-[#e86c09] sm:border-[12px] sm:border-b-0" />
            <div className="hero-bag absolute bottom-[13%] left-[31%] z-10 flex h-[55%] w-[43%] rotate-[-2deg] flex-col items-center justify-center rounded-b-2xl rounded-t-md bg-gradient-to-br from-[#ffad45] to-[#f47712] p-3 shadow-[0_20px_28px_rgba(112,62,20,0.25)]">
              <div className="hero-bag-side" />
              <div className="hero-bag-content">
                <div className="w-full rounded-xl bg-white/90 p-2 shadow-sm sm:p-3">
                  <img className="mx-auto h-auto w-full max-w-[220px] object-contain" src={logo} alt="" />
                </div>
                <span className="mt-2 text-[10px] font-bold text-[#0b2b66] sm:text-xs">SABKE GHAR KI ONLINE DUKAN</span>
              </div>
            </div>

            <div className="hero-product hero-product-left absolute left-[8%] top-[33%] z-20 grid h-[19%] w-[22%] place-items-center rounded-2xl border border-white bg-white/95 text-5xl shadow-xl sm:text-6xl" aria-hidden="true">{slide.products[0]}</div>
            <div className="hero-product hero-product-right absolute right-[6%] top-[32%] z-20 grid h-[24%] w-[19%] place-items-center rounded-2xl border border-white bg-white/95 text-5xl shadow-xl sm:text-6xl" aria-hidden="true">{slide.products[1]}</div>
            <div className="hero-product hero-product-bottom absolute right-[11%] bottom-[10%] z-20 grid h-[19%] w-[25%] place-items-center rounded-2xl border border-white bg-white/95 text-5xl shadow-xl sm:text-6xl" aria-hidden="true">{slide.products[2]}</div>
            <div className="absolute left-[17%] bottom-[8%] z-20 grid h-[16%] w-[19%] place-items-center rounded-2xl border border-white bg-white/95 text-4xl shadow-xl sm:text-5xl" aria-hidden="true">{slide.products[3]}</div>
            <div className="hero-product hero-product-top absolute right-[35%] top-[8%] z-20 grid h-[15%] w-[15%] place-items-center rounded-2xl border border-white bg-white/95 text-4xl shadow-xl sm:text-5xl" aria-hidden="true">{slide.products[4]}</div>

            <div className="absolute bottom-[5%] left-[29%] z-20 h-[4%] w-[47%] rounded-full bg-[#b8c5dc]/70 blur-md" />
            <div className="absolute right-[4%] top-[18%] h-3 w-12 rotate-[-35deg] rounded-full bg-[#ff7900]" />
            <div className="absolute right-[1%] top-[25%] h-3 w-10 rotate-[-15deg] rounded-full bg-[#ff7900]" />
            <div className="absolute right-[5%] top-[31%] h-3 w-8 rotate-[15deg] rounded-full bg-[#ff7900]" />
            <div className="hero-note hero-note-top">
              <span className="hero-note-icon" aria-hidden="true">✦</span>
              <span><strong>{slide.topNote}</strong><small>{slide.topDetail}</small></span>
            </div>
            <div className="hero-note hero-note-bottom">
              <span className="hero-note-icon hero-note-icon-accent" aria-hidden="true">♡</span>
              <span><strong>{slide.bottomNote}</strong><small>{slide.bottomDetail}</small></span>
            </div>
          </div>
          </div>
          <div className="hero-controls" role="group" aria-label="Featured collection controls">
            {heroSlides.map((heroSlide, index) => (
              <button
                key={heroSlide.eyebrow}
                type="button"
                className={`hero-slide-dot ${index === activeSlide ? "is-active" : ""}`}
                aria-label={`Show slide ${index + 1}: ${heroSlide.eyebrow}`}
                aria-current={index === activeSlide ? "true" : undefined}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </section>

        <section
          id="benefits"
          aria-label="Shopping benefits"
          className="mb-8 grid grid-cols-1 divide-y divide-slate-200 rounded-3xl border border-white bg-white px-4 py-3 shadow-[0_12px_35px_rgba(20,40,90,0.09)] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4"
        >
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-center gap-4 px-4 py-4 sm:justify-center lg:px-5">
              {benefit.icon}
              <div>
                <h3 className="font-bold leading-5 text-[#102858]">{benefit.title}</h3>
                <p className="text-sm font-medium text-[#102858]/80">{benefit.detail}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="my-12 grid gap-8 overflow-hidden rounded-[2rem] bg-[#0b2b66] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
              A little bit of everything
            </p>
            <h2 className="max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              Everyday shopping, made a little easier.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-blue-100">
              Explore electronics, fashion, home and kitchen, and beauty and care — all in one place.
              Find a category that fits your day and start browsing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/categories"
                className="rounded-full bg-[#ff7900] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#ed6900]"
              >
                Explore categories <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/about"
                className="rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                About HARghAR
              </Link>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {categories.slice(0, 3).map((category) => (
              <div
                key={category.name}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-2xl" aria-hidden="true">
                  {category.icon}
                </span>
                <div>
                  <h3 className="font-bold">{category.name}</h3>
                  <p className="mt-1 text-sm text-blue-100">{category.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="categories" className="pb-14 pt-8 sm:pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ff7900]">Find your favourites</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0b2b66] sm:text-4xl">
                Shop by category
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600">
                Browse everyday essentials, family favourites, and more.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="rounded-full bg-white px-3 py-2 text-xs font-bold text-slate-600 shadow-sm">
                {categories.length} categories
              </span>
              <Link to="/categories" className="text-sm font-bold text-[#0b2b66] transition hover:text-[#ff7900]">
                Explore all <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {categorySections.map((section, index) => {
            const activeCategorySlide = Math.min(
              activeCategorySlides[section.id] ?? 0,
              section.slides.length - 1,
            );
            const slideCategories = section.slides[activeCategorySlide];

            return (
              <section
                key={section.id}
                className="home-category-group"
                data-tone={section.tone}
                aria-labelledby={`${section.id}-title`}
              >
                <header className="home-category-group-header">
                  <span className="home-category-group-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="home-category-group-eyebrow">{section.eyebrow}</p>
                    <h3 id={`${section.id}-title`}>{section.title}</h3>
                    <p className="home-category-group-description">{section.description}</p>
                  </div>
                  <span className="home-category-group-count">
                    {section.categories.length} {section.categories.length === 1 ? "category" : "categories"}
                  </span>
                </header>

                <div
                  key={`${section.id}-${activeCategorySlide}`}
                  className={`home-category-grid ${
                    slideCategories.length === 2 ? "home-category-grid--two" : ""
                  }`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Slide ${activeCategorySlide + 1} of ${section.slides.length}`}
                  aria-live="polite"
                >
                  {slideCategories.map((category) => (
                    <Link
                      key={category.name}
                      to={`/shop?category=${encodeURIComponent(category.name)}`}
                      className="category-card group rounded-2xl border border-white bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7900] focus-visible:ring-offset-2"
                    >
                      <div
                        className={`mb-4 grid aspect-[1.7] place-items-center rounded-xl ${category.color}`}
                        aria-hidden="true"
                      >
                        <span className="text-6xl transition-transform group-hover:scale-110">{category.icon}</span>
                      </div>
                      <h4 className="font-bold text-[#102858]">{category.name}</h4>
                      <p className="mt-1 text-sm text-slate-600">{category.detail}</p>
                    </Link>
                  ))}
                </div>

                {section.slides.length > 1 && (
                  <div className="category-carousel-dots" role="group" aria-label={`${section.title} slides`}>
                    {section.slides.map((categorySlide, slideIndex) => (
                      <button
                        key={categorySlide[0].name}
                        type="button"
                        className={`category-carousel-dot ${activeCategorySlide === slideIndex ? "is-active" : ""}`}
                        aria-label={`Show ${section.title} slide ${slideIndex + 1}`}
                        aria-current={activeCategorySlide === slideIndex ? "true" : undefined}
                        onClick={() =>
                          setActiveCategorySlides((currentSlides) => ({
                            ...currentSlides,
                            [section.id]: slideIndex,
                          }))
                        }
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
