import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/HarGhar Logo.png";
import { ApiError, login, setAuthToken } from "../api/client";

function AdminLogin() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");
    if (typeof email !== "string" || typeof password !== "string") {
      setMessage("Enter your email and password.");
      return;
    }

    try {
      const result = await login(email, password);
      setAuthToken(result.token);
      window.localStorage.setItem("admin_user", JSON.stringify(result.user));
      navigate("/");
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setMessage("Invalid email or password");
      } else if (error instanceof ApiError && error.status === 403) {
        setMessage("You do not have admin access");
      } else {
        setMessage("Unable to sign in. Please try again.");
      }
    }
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
