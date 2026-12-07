import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/HarGhar Logo.png";

function AdminSignup() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Admin account creation is not connected to an authentication service yet.");
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="admin-signup-title">
        <Link className="auth-brand" to="/" aria-label="HARghAR admin home">
          <img src={logo} alt="HARghAR" />
          <span>ADMIN PORTAL</span>
        </Link>
        <p className="auth-eyebrow">GET STARTED</p>
        <h1 id="admin-signup-title">Create an admin account</h1>
        <p className="auth-description">Set up your details to manage the HARghAR store.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-signup-name">Full name</label>
          <input
            id="admin-signup-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
          />
          <label htmlFor="admin-signup-email">Email address</label>
          <input
            id="admin-signup-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
          <label htmlFor="admin-signup-password">Password</label>
          <input
            id="admin-signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            minLength={8}
            required
          />
          <button type="submit">Create admin account</button>
        </form>

        {message && <p className="auth-message" role="status">{message}</p>}
        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}

export default AdminSignup;
