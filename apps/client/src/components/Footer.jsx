import { Link } from "react-router-dom";
import logo from "../assets/HarGhar Logo.png";

const Footer = () => {
  const siteUrl = encodeURIComponent(window.location.origin);
  const shareText = encodeURIComponent("Discover HARghAR — a better way to shop local.");

  return (
    <footer id="contact" className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-sm">
            <Link to="/" aria-label="HARghAR home">
              <img className="h-10 w-auto object-contain" src={logo} alt="HARghAR" />
            </Link>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              A better way to discover and support the businesses in your neighbourhood.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm" aria-label="Footer navigation">
            <Link className="text-slate-600 hover:text-emerald-700" to="/">
              Home
            </Link>
            <Link className="text-slate-600 hover:text-emerald-700" to="/login">
              Log in
            </Link>
            <Link className="text-slate-600 hover:text-emerald-700" to="/signup">
              Sign up
            </Link>
          </nav>
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-800">Share HARghAR</p>
            <div className="flex flex-wrap gap-2">
              <a
                className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-emerald-600 hover:text-emerald-700"
                href={`https://www.facebook.com/sharer/sharer.php?u=${siteUrl}`}
                target="_blank"
                rel="noreferrer"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V10H7v3h2.8v8h3.7z" />
                </svg>
                Facebook
              </a>
              <a
                className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-emerald-600 hover:text-emerald-700"
                href={`https://twitter.com/intent/tweet?url=${siteUrl}&text=${shareText}`}
                target="_blank"
                rel="noreferrer"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.4 6.9L18.9 2zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20z" />
                </svg>
                X
              </a>
              <a
                className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-emerald-600 hover:text-emerald-700"
                href={`https://wa.me/?text=${shareText}%20${siteUrl}`}
                target="_blank"
                rel="noreferrer"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.88 11.88 0 0 0 3.45 19.2L2 22l2.9-.76a11.87 11.87 0 0 0 15.62-17.76Zm-8.47 16.3a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-2.15.56.57-2.1-.23-.37a9.85 9.85 0 1 1 7.19 3.49Zm5.41-7.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.51-1.78-1.69-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="mt-7 border-t border-slate-100 pt-5 text-xs text-slate-500">
          © {new Date().getFullYear()} HARghAR. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;