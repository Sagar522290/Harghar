import CategoryCarousel from "../components/CategoryCarousel";
import categories from "../data/categories";

function Categories() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8">
      <header className="category-page-header mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff7900]">Explore HARghAR</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-[#0b2b66] sm:text-5xl">
            Find your kind of <span className="text-[#ff7900]">everyday.</span>
          </h1>
          <p className="mt-3 max-w-xl text-slate-600">
            Browse collections for your home, your style, and all the little things in between.
          </p>
        </div>
        <div className="category-count-badge" aria-label={`${categories.length} categories to explore`}>
          <strong>{categories.length}</strong>
          <span>categories<br />to explore</span>
        </div>
      </header>

      <CategoryCarousel variant="page" />
    </main>
  );
}

export default Categories;