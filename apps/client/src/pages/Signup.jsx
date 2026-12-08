import { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Account creation is not connected yet. Please try again later.");
  }

  return (
    <section className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center justify-center px-5 py-10 sm:px-8">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
          Join your local community
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Create account</h1>
        <p className="mb-7 mt-2 text-sm text-slate-600">Get started with a better way to shop local.</p>
        <form className="grid gap-3" onSubmit={handleSubmit}>
          <label className="text-sm font-medium text-slate-700" htmlFor="signup-name">Full name</label>
          <input
            id="signup-name"
            name="name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            className="w-full min-w-0 rounded-lg border border-slate-300 px-3 py-3 text-base outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 sm:py-2.5 sm:text-sm"
            required
          />
          <label className="mt-2 text-sm font-medium text-slate-700" htmlFor="signup-email">Email address</label>
          <input
            id="signup-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className="w-full min-w-0 rounded-lg border border-slate-300 px-3 py-3 text-base outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 sm:py-2.5 sm:text-sm"
            required
          />
          <label className="mt-2 text-sm font-medium text-slate-700" htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            name="password"
            type="password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            className="w-full min-w-0 rounded-lg border border-slate-300 px-3 py-3 text-base outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 sm:py-2.5 sm:text-sm"
            minLength={8}
            required
          />
          <button
            className="mt-3 rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
            type="submit"
          >
            Create account
          </button>
        </form>
        {message && <p className="mt-4 text-sm text-amber-700" role="status">{message}</p>}
        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link className="font-semibold text-emerald-700 hover:text-emerald-800" to="/login">
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Signup;