import { useState } from "react";
import { Link } from "react-router-dom";
import categories from "../data/categories";

const cardsPerSlide = 4;
const slides = Array.from({ length: Math.ceil(categories.length / cardsPerSlide) }, (_, index) =>
  categories.slice(index * cardsPerSlide, (index + 1) * cardsPerSlide),
);

function CategoryCarousel({ variant = "page" }) {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div className={`category-carousel category-carousel--${variant}`}>
      <div
        key={activeSlide}
        className="category-carousel-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        role="group"
        aria-roledescription="slide"
        aria-label={`Slide ${activeSlide + 1} of ${slides.length}`}
        aria-live="polite"
      >
        {slides[activeSlide].map((category) => (
          <Link
            key={category.name}
            to={`/shop?category=${encodeURIComponent(category.name)}`}
            className="category-card group rounded-2xl border border-white bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7900] focus-visible:ring-offset-2"
          >
            <div className={`category-carousel-art grid place-items-center rounded-xl ${category.color}`} aria-hidden="true">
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

      <div className="category-carousel-dots" role="group" aria-label="Choose category slide">
        {slides.map((slide, index) => (
          <button
            key={slide[0].name}
            type="button"
            className={`category-carousel-dot ${activeSlide === index ? "is-active" : ""}`}
            aria-label={`Show category slide ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default CategoryCarousel;
