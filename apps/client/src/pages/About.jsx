import { Link } from "react-router-dom";

function About() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8">
      <section className="rounded-3xl bg-white/80 p-7 shadow-sm sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff7900]">About HARghAR</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-[#0b2b66] sm:text-6xl">
          Bringing local shopping closer to home.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          HARghAR is built to make everyday shopping simple while helping people discover the stores and products
          around them.
        </p>
        <Link
          className="mt-8 inline-flex rounded-full bg-[#ff7900] px-6 py-3 font-semibold text-white transition hover:bg-[#ed6900]"
          to="/shop"
        >
          Explore the shop <span className="ml-2" aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["Shop with ease", "Find everyday essentials and discover something new in one place."],
          ["Support local", "Make it easier to find and support businesses in your neighbourhood."],
          ["A better experience", "Enjoy a straightforward, friendly way to shop online."],
        ].map(([title, description]) => (
          <article key={title} className="rounded-2xl border border-white bg-white/75 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#0b2b66]">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default About;