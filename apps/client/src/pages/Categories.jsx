import { Link } from "react-router-dom";
import categories from "../data/categories";

function Categories() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff7900]">Explore HARghAR</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-[#0b2b66] sm:text-5xl">
          Shop by category
        </h1>
        <p className="mt-3 max-w-xl text-slate-600">
          Browse popular departments and find what you need for home and everyday life.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/shop?category=${encodeURIComponent(category.name)}`}
            className="group rounded-2xl border border-white bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className={`grid aspect-[1.4] place-items-center rounded-xl ${category.color}`} aria-hidden="true">
              <span className="text-7xl transition-transform group-hover:scale-110">{category.icon}</span>
            </div>
            <h2 className="mt-4 font-bold text-[#102858]">{category.name}</h2>
            <p className="mt-1 text-sm text-slate-600">{category.detail}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-[#f16a00]">
              Browse category <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Categories;