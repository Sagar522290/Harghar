import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import logo from "../assets/HarGhar Logo.png";
import categories from "../data/categories";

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

function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 sm:px-6 lg:px-7">
        <section
          id="shop"
          className="grid min-h-[530px] items-center gap-8 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-4 lg:py-12"
        >
          <div className="relative z-10 max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-[#102858]">
              <svg className="h-5 w-5 text-[#ff7900]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.2 1 4 13h6l-.8 10L20 10h-6z" />
              </svg>
              Big Savings. Bigger Happiness!
            </p>
            <h1 className="text-5xl font-black leading-[0.98] tracking-[-0.055em] text-[#0b2b66] sm:text-6xl lg:text-[clamp(4rem,6.1vw,6.6rem)]">
              Everything Your
              <span className="mt-1 block italic text-[#ff7900]">Home Needs</span>
            </h1>
            <h2 className="mt-4 text-2xl font-bold italic tracking-tight text-[#102858] sm:text-3xl">
              Shop Smart <span className="text-[#ff7900]">·</span> Live Better
            </h2>
            <p id="about" className="mt-5 max-w-lg text-base leading-7 text-[#243a63] sm:text-lg">
              From daily essentials to the latest trends — HARghAR brings you the best products at unbeatable prices.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#ff7900] px-8 py-4 text-lg font-bold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-[#ed6900] sm:text-xl"
            >
              <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M2 3h2l2.2 12.2a2 2 0 0 0 2 1.7h9.8a2 2 0 0 0 1.9-1.5L22 7H5.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9.5" cy="20" r="1.5" fill="currentColor" />
                <circle cx="18" cy="20" r="1.5" fill="currentColor" />
              </svg>
              Shop Now
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div
            role="img"
            aria-label="A HARghAR shopping bag surrounded by everyday products"
            className="relative mx-auto aspect-[1.16] w-full max-w-[660px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#dce9ff] via-[#f2f4ff] to-[#ffdcb7] shadow-[0_24px_70px_rgba(16,40,88,0.12)]"
          >
            <div className="absolute left-[8%] top-[10%] h-[27%] w-[25%] rounded-xl border-[8px] border-white/80 bg-gradient-to-br from-sky-100 to-indigo-100 shadow-inner" />
            <div className="absolute right-[9%] top-[8%] h-[30%] w-[22%] rounded-xl border-[8px] border-white/80 bg-gradient-to-br from-blue-100 to-white/90 shadow-inner" />
            <div className="absolute bottom-0 h-[25%] w-full bg-white/70" />
            <div className="absolute bottom-[18%] left-[12%] h-[27%] w-4 rounded-full bg-emerald-700/80" />
            <div className="absolute bottom-[31%] left-[3%] h-[16%] w-24 rounded-[100%] bg-emerald-500/75 blur-[1px]" />
            <div className="absolute bottom-[40%] left-[10%] h-[16%] w-24 rotate-[-25deg] rounded-[100%] bg-emerald-600/70" />
            <div className="absolute bottom-[26%] left-[4%] h-[15%] w-20 rotate-[25deg] rounded-[100%] bg-emerald-400/80" />

            <div className="absolute left-[39%] top-[14%] h-[18%] w-[30%] rounded-t-[45%] border-[10px] border-b-0 border-[#e86c09] sm:border-[12px] sm:border-b-0" />
            <div className="absolute bottom-[13%] left-[31%] z-10 flex h-[55%] w-[43%] rotate-[-2deg] flex-col items-center justify-center rounded-b-2xl rounded-t-md bg-gradient-to-br from-[#ffad45] to-[#f47712] p-3 shadow-[0_20px_28px_rgba(112,62,20,0.25)]">
              <div className="w-full rounded-xl bg-white/90 p-2 shadow-sm sm:p-3">
                <img className="mx-auto h-auto w-full max-w-[220px] object-contain" src={logo} alt="" />
              </div>
              <span className="mt-2 text-[10px] font-bold text-[#0b2b66] sm:text-xs">SABKE GHAR KI ONLINE DUKAN</span>
            </div>

            <div className="absolute left-[8%] top-[33%] z-20 grid h-[19%] w-[22%] place-items-center rounded-2xl border border-white bg-white/95 text-5xl shadow-xl sm:text-6xl" aria-hidden="true">🎧</div>
            <div className="absolute right-[6%] top-[32%] z-20 grid h-[24%] w-[19%] place-items-center rounded-2xl border border-white bg-white/95 text-5xl shadow-xl sm:text-6xl" aria-hidden="true">📱</div>
            <div className="absolute right-[11%] bottom-[10%] z-20 grid h-[19%] w-[25%] place-items-center rounded-2xl border border-white bg-white/95 text-5xl shadow-xl sm:text-6xl" aria-hidden="true">👟</div>
            <div className="absolute left-[17%] bottom-[8%] z-20 grid h-[16%] w-[19%] place-items-center rounded-2xl border border-white bg-white/95 text-4xl shadow-xl sm:text-5xl" aria-hidden="true">🎁</div>
            <div className="absolute right-[35%] top-[8%] z-20 grid h-[15%] w-[15%] place-items-center rounded-2xl border border-white bg-white/95 text-4xl shadow-xl sm:text-5xl" aria-hidden="true">🧴</div>

            <div className="absolute bottom-[5%] left-[29%] z-20 h-[4%] w-[47%] rounded-full bg-[#b8c5dc]/70 blur-md" />
            <div className="absolute right-[4%] top-[18%] h-3 w-12 rotate-[-35deg] rounded-full bg-[#ff7900]" />
            <div className="absolute right-[1%] top-[25%] h-3 w-10 rotate-[-15deg] rounded-full bg-[#ff7900]" />
            <div className="absolute right-[5%] top-[31%] h-3 w-8 rotate-[15deg] rounded-full bg-[#ff7900]" />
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

        {/* Main content */}
        <section id="categories" className="pb-14 pt-8 sm:pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#ff7900]">Find your favourites</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0b2b66] sm:text-4xl">
                Shop by category
              </h2>
            </div>
            <Link to="/categories" className="text-sm font-bold text-[#0b2b66] transition hover:text-[#ff7900]">
              Explore all <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/shop?category=${encodeURIComponent(category.name)}`}
                className="group rounded-2xl border border-white bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7900] focus-visible:ring-offset-2"
              >
                <div
                  className={`mb-4 grid aspect-[1.7] place-items-center rounded-xl ${category.color}`}
                  aria-hidden="true"
                >
                  <span className="text-6xl transition-transform group-hover:scale-110">{category.icon}</span>
                </div>
                <h3 className="font-bold text-[#102858]">{category.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{category.detail}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
