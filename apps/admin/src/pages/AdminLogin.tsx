import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/HarGhar Logo.png";

function AdminLogin() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Admin sign-in is not connected to an authentication service yet.");
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="admin-login-title">
        <Link className="auth-brand" to="/" aria-label="HARghAR admin home">
          <img src={logo} alt="HARghAR" />
          <span>ADMIN PORTAL</span>
        </Link>
        <p className="auth-eyebrow">WELCOME BACK</p>
        <h1 id="admin-login-title">Sign in to your account</h1>
        <p className="auth-description">Manage your store, orders, and customers.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-login-email">Email address</label>
          <input
            id="admin-login-email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="admin@example.com"
            required
          />
          <div className="auth-password-label">
            <label htmlFor="admin-login-password">Password</label>
            <span>Keep your account secure</span>
          </div>
          <input
            id="admin-login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />
          <button type="submit">Sign in</button>
        </form>

        {message && <p className="auth-message" role="status">{message}</p>}
        <p className="auth-switch">
          New admin? <Link to="/signup">Create an account</Link>
        </p>
      </section>
    </main>
  );
}

export default AdminLogin;
