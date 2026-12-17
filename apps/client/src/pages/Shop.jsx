import { Link, useSearchParams } from "react-router-dom";
import categories from "../data/categories";

function Shop() {
  const [searchParams] = useSearchParams();
  const selectedCategory = categories.find((category) => category.name === searchParams.get("category"));

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8">
      <header className="rounded-3xl bg-white/80 p-7 shadow-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff7900]">Shop local</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-[#0b2b66] sm:text-5xl">
          {selectedCategory ? selectedCategory.name : "Shop all"}
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          {selectedCategory
            ? selectedCategory.detail
            : "Explore the HARghAR collection and find something for your home and everyday life."}
        </p>
      </header>

      <nav className="mt-7 flex flex-wrap gap-2" aria-label="Shop categories">
        <Link
          to="/shop"
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            selectedCategory ? "bg-white text-[#102858]" : "bg-[#ff7900] text-white"
          }`}
        >
          All items
        </Link>
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/shop?category=${encodeURIComponent(category.name)}`}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              selectedCategory?.name === category.name
                ? "bg-[#ff7900] text-white"
                : "bg-white text-[#102858] hover:text-[#f16a00]"
            }`}
          >
            {category.name}
          </Link>
        ))}
      </nav>

      <section className="mt-8 rounded-3xl border border-white bg-white/75 px-6 py-14 text-center shadow-sm sm:py-20">
        <span className="text-5xl" aria-hidden="true">🛍️</span>
        <h2 className="mt-4 text-2xl font-bold text-[#0b2b66]">We’re getting the shelves ready</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">
          Product listings aren’t available yet. Browse categories now, and check back soon for local finds.
        </p>
        <Link
          to="/categories"
          className="mt-6 inline-flex rounded-full border border-[#ff7900] px-5 py-2.5 text-sm font-semibold text-[#e96700] transition hover:bg-orange-50"
        >
          Browse categories
        </Link>
      </section>
    </main>
  );
}

export default Shop;
