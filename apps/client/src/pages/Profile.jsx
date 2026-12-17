import { Link } from "react-router-dom";

function Profile() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
      <header className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff7900]">Your account</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-[#0b2b66] sm:text-4xl">My profile</h1>
        <p className="mt-2 text-sm text-slate-600">View your account details and shopping activity.</p>
      </header>

      <section className="flex flex-col gap-5 rounded-3xl bg-[#0b2b66] p-6 text-white shadow-xl shadow-blue-950/10 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white/15 text-2xl font-black" aria-hidden="true">
            G
          </div>
          <div>
            <p className="text-sm font-semibold text-blue-100">Welcome to HARghAR</p>
            <h2 className="mt-1 text-2xl font-bold">Guest shopper</h2>
            <span className="mt-2 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-blue-50">
              Not signed in
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/login"
            className="rounded-full bg-[#ff7900] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#ed6900]"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="rounded-full border border-white/50 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Create account
          </Link>
        </div>
      </section>

      <div className="mt-7 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="grid gap-6">
          <section className="rounded-3xl border border-white bg-white p-6 shadow-sm sm:p-7" aria-labelledby="profile-details-title">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="profile-details-title" className="text-xl font-bold text-[#0b2b66]">Profile details</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Your personal information will appear here after you sign in.
                </p>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-orange-50 text-xl" aria-hidden="true">
                👤
              </span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Name</p>
                <p className="mt-1 font-semibold text-slate-700">Not available</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</p>
                <p className="mt-1 font-semibold text-slate-700">Not available</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Delivery address</p>
                <p className="mt-1 font-semibold text-slate-700">No address added</p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-white bg-white p-6 shadow-sm sm:p-7" aria-labelledby="orders-title">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 id="orders-title" className="text-xl font-bold text-[#0b2b66]">Recent orders</h2>
                <p className="mt-1 text-sm text-slate-600">Your order activity will be shown here.</p>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-xl" aria-hidden="true">
                📦
              </span>
            </div>
            <div className="mt-5 rounded-2xl border border-dashed border-slate-300 px-5 py-8 text-center">
              <p className="font-semibold text-slate-700">No orders to show yet</p>
              <p className="mt-1 text-sm text-slate-500">Browse the shop to explore HARghAR categories.</p>
              <Link to="/shop" className="mt-4 inline-flex text-sm font-bold text-[#e96700] hover:text-[#0b2b66]">
                Explore the shop <span className="ml-1" aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-3xl border border-white bg-white p-6 shadow-sm sm:p-7">
          <h2 className="text-xl font-bold text-[#0b2b66]">Account shortcuts</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Customer sign-in and profile storage are not connected yet. These pages are currently for display only.
          </p>
          <nav className="mt-5 grid gap-3" aria-label="Account shortcuts">
            <Link to="/login" className="rounded-xl bg-orange-50 px-4 py-3 text-sm font-semibold text-[#a84300] transition hover:bg-orange-100">
              Log in to your account <span className="float-right" aria-hidden="true">→</span>
            </Link>
            <Link to="/signup" className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-[#102858] transition hover:bg-slate-100">
              Create a new account <span className="float-right" aria-hidden="true">→</span>
            </Link>
            <Link to="/contact" className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-[#102858] transition hover:bg-slate-100">
              Contact support <span className="float-right" aria-hidden="true">→</span>
            </Link>
          </nav>
        </aside>
      </div>
    </main>
  );
}

export default Profile;
