import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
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
  const { pathname } = useLocation();

  const navItems = [
    { label: "Home", to: "/", dropdown: false },
    { label: "Shop", to: "/shop", dropdown: true },
    { label: "Categories", to: "/categories", dropdown: true },
    { label: "About", to: "/about", dropdown: false },
    { label: "Contact", to: "/contact", dropdown: false },
  ];

  const isActive = (to) => pathname === to || (to !== "/" && pathname.startsWith(to));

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
        className="relative grid min-h-[88px] w-full grid-cols-[auto_1fr] items-center gap-3 border-b border-white/80 bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(20,40,90,0.10)] backdrop-blur sm:px-6 lg:grid-cols-[100px_minmax(390px,1fr)_minmax(240px,480px)_auto] lg:gap-5 lg:px-7"
        aria-label="Main navigation"
      >
        <Link to="/" className="shrink-0" aria-label="HARghAR home">
          <img className="h-11 w-auto object-contain sm:h-[58px]" src={logo} alt="HARghAR" />
        </Link>

        <div className="hidden items-center justify-start gap-1 whitespace-nowrap text-xs font-semibold text-[#112858] lg:flex lg:text-sm">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-1 rounded-full px-2 py-2.5 transition lg:px-3 lg:py-3 ${
                isActive(item.to)
                  ? "text-[#f16a00] underline decoration-[#ff7900] decoration-2 underline-offset-8"
                  : "text-[#112858] hover:text-[#f16a00] hover:underline hover:decoration-[#ff7900] hover:decoration-2 hover:underline-offset-8"
              }`}
            >
              {item.label}
              {item.dropdown && <Chevron />}
            </Link>
          ))}
        </div>

        <label className="hidden h-11 w-full items-center gap-3 rounded-full border border-indigo-100 bg-[#f7f8ff] px-4 text-[#102858] lg:flex">
          <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
            <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
          />
        </label>

        <div className="flex justify-end items-center gap-3 sm:gap-5">
          <Link to="/profile" className="text-[#102858] transition hover:text-[#f16a00]" aria-label="Your profile">
            <svg className="h-7 w-7 sm:h-8 sm:w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
            <svg className="h-7 w-7 sm:h-8 sm:w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
            className="grid h-10 w-10 place-items-center rounded-full text-[#102858] transition hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7900] lg:hidden"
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
        <div className="mx-auto grid max-w-6xl gap-1">
          <label className="mb-2 flex h-11 items-center gap-3 rounded-full border border-indigo-100 bg-[#f7f8ff] px-4 text-[#102858]">
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
              <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
              type="search"
              placeholder="Search products..."
              aria-label="Search products"
            />
          </label>
          {navItems.map((item) => (
            <Link
              key={item.to}
              className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive(item.to)
                  ? "text-[#f16a00] underline decoration-[#ff7900] decoration-2 underline-offset-8"
                  : "text-[#102858] hover:bg-slate-50 hover:text-[#f16a00] hover:underline hover:decoration-[#ff7900] hover:decoration-2 hover:underline-offset-8"
              }`}
              to={item.to}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
