import { useState } from "react";

function Contact() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("The contact form is not connected yet. Please try again later.");
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <section>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff7900]">We’re here to help</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-[#0b2b66] sm:text-5xl">Contact us</h1>
          <p className="mt-4 max-w-md leading-7 text-slate-600">
            Have a question or feedback? Send us a message and our team will be happy to help.
          </p>
        </section>

        <form className="grid gap-4 rounded-3xl border border-white bg-white p-6 shadow-sm sm:p-8" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Name
              <input
                className="w-full min-w-0 rounded-xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-[#ff7900] focus:ring-2 focus:ring-orange-100 sm:text-sm"
                name="name"
                type="text"
                autoComplete="name"
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Email
              <input
                className="w-full min-w-0 rounded-xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-[#ff7900] focus:ring-2 focus:ring-orange-100 sm:text-sm"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Message
            <textarea
              className="min-h-36 w-full min-w-0 resize-y rounded-xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-[#ff7900] focus:ring-2 focus:ring-orange-100 sm:text-sm"
              name="message"
              rows={5}
              required
            />
          </label>
          <button
            className="justify-self-start rounded-full bg-[#ff7900] px-6 py-3 font-semibold text-white transition hover:bg-[#ed6900] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            type="submit"
          >
            Send message
          </button>
          {message && <p className="text-sm text-amber-700" role="status">{message}</p>}
        </form>
      </div>
    </main>
  );
}

export default Contact;