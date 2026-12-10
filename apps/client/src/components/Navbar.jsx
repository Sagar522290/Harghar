import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/HarGhar Logo.png";

function Chevron() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full">
      <nav
        className="relative flex min-h-[72px] w-full flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-white/80 bg-white/95 px-4 py-2 shadow-[0_12px_35px_rgba(20,40,90,0.10)] backdrop-blur sm:px-6 lg:px-7 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(180px,260px)_minmax(0,1fr)] lg:gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(220px,360px)_minmax(0,1fr)] xl:gap-4 2xl:grid-cols-[minmax(0,1fr)_minmax(260px,440px)_minmax(0,1fr)]"
        aria-label="Main navigation"
      >
        <div className="flex min-w-0 items-center gap-2 xl:gap-3">
          <Link to="/" className="shrink-0" aria-label="HARghAR home">
            <img className="h-9 w-auto object-contain sm:h-10 lg:h-8 xl:h-9 2xl:h-10" src={logo} alt="HARghAR" />
          </Link>

          <div className="hidden items-center gap-2 whitespace-nowrap text-[10px] font-semibold text-[#102858] lg:flex xl:gap-3 xl:text-[11px] 2xl:text-xs">
            <Link to="/" className="rounded-full px-1 py-2 text-[#f16a00] transition-colors hover:text-[#d96200] hover:underline underline-offset-4 2xl:px-2">
              Home
            </Link>
            <Link to="/shop" className="flex items-center gap-1 rounded-full px-1 py-2 transition-colors hover:text-[#f16a00] hover:underline underline-offset-4 2xl:px-2">
              Shop <Chevron />
            </Link>
            <Link
              to="/categories"
              className="flex items-center gap-1 rounded-full px-1 py-2 transition-colors hover:text-[#f16a00] hover:underline underline-offset-4 2xl:px-2"
            >
              Categories <Chevron />
            </Link>
            <Link to="/about" className="rounded-full px-1 py-2 transition-colors hover:text-[#f16a00] hover:underline underline-offset-4 2xl:px-2">
              About
            </Link>
            <Link to="/contact" className="rounded-full px-1 py-2 transition-colors hover:text-[#f16a00] hover:underline underline-offset-4 2xl:px-2">
              Contact
            </Link>
          </div>
        </div>

        <label className="order-last flex h-9 w-full min-w-0 items-center gap-2 rounded-full border border-indigo-100 bg-[#f7f8ff] px-3 text-[#102858] shadow-sm transition focus-within:border-[#ff7900] focus-within:ring-2 focus-within:ring-orange-100 xl:order-none xl:mx-0 xl:w-auto xl:max-w-none xl:flex-1">
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
            <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            className="w-full bg-transparent text-xs outline-none placeholder:text-slate-500"
            type="search"
            placeholder="Search products, categories..."
            aria-label="Search products"
          />
        </label>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4 lg:justify-self-end">
          <Link to="/profile" className="text-[#102858] transition hover:text-[#f16a00]" aria-label="Your profile">
            <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="7.5" r="3.5" stroke="currentColor" strokeWidth="1.7" />
              <path
                d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </Link>
          <Link to="/signup" className="relative text-[#102858] transition hover:text-[#f16a00]" aria-label="Shopping cart">
            <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M2.5 3h2l2.2 12.2a2 2 0 0 0 2 1.7h9.8a2 2 0 0 0 1.9-1.5L22 7H5.2"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9.5" cy="20" r="1.4" fill="currentColor" />
              <circle cx="18" cy="20" r="1.4" fill="currentColor" />
            </svg>
            <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
              0
            </span>
          </Link>
          <button
            className="grid h-9 w-9 place-items-center rounded-full text-[#102858] transition hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7900] lg:hidden"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

      </nav>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`${menuOpen ? "block" : "hidden"} absolute inset-x-0 top-full border-b border-slate-200 bg-white px-4 py-3 shadow-lg lg:hidden`}
      >
        <div className="mx-auto grid max-w-6xl gap-2">
          <Link className="rounded-xl px-4 py-3 text-sm font-semibold text-[#f16a00] transition-colors hover:text-[#d96200] hover:underline underline-offset-4" to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link className="rounded-xl px-4 py-3 text-sm font-semibold text-[#102858] transition-colors hover:text-[#f16a00] hover:underline underline-offset-4" to="/shop" onClick={() => setMenuOpen(false)}>
            Shop
          </Link>
          <Link className="rounded-xl px-4 py-3 text-sm font-semibold text-[#102858] transition-colors hover:text-[#f16a00] hover:underline underline-offset-4" to="/categories" onClick={() => setMenuOpen(false)}>
            Categories
          </Link>
          <Link className="rounded-xl px-4 py-3 text-sm font-semibold text-[#102858] transition-colors hover:text-[#f16a00] hover:underline underline-offset-4" to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link className="rounded-xl px-4 py-3 text-sm font-semibold text-[#102858] transition-colors hover:text-[#f16a00] hover:underline underline-offset-4" to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
