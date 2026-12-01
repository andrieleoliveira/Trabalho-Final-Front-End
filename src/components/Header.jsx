import { useState } from "react";
import { Link } from "react-router";
import "./Header.css";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="ob-header">
      <nav className="ob-navbar">

        {/* Logo */}
        <Link to="/home" className="ob-logo">
          <span className="ob-logo-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3" />
              <path d="M2 12a22 22 0 0 0 20 0" />
              <path d="M12 12v1" />
            </svg>
          </span>

          <span>openboard.</span>
        </Link>

        {/* Menu mobile */}
        <button
          className="ob-menu-toggle"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Alternar menu"
          aria-expanded={menuAberto}
        >
          {menuAberto ? "✕" : "☰"}
        </button>

        <div className={`ob-menu ${menuAberto ? "ob-menu-open" : ""}`}>

          {/* Links de navegação */}
          <div className="ob-links">
            <Link to="/home" onClick={() => setMenuAberto(false)}>
              Início
            </Link>

            <Link to="/home#vagas" onClick={() => setMenuAberto(false)}>
              Explorar vagas
            </Link>
          </div>

          {/* Botões */}
          <div className="ob-actions">

            <Link
              to="/"
              className="ob-login"
              onClick={() => setMenuAberto(false)}
            >
              Entrar
            </Link>

            <Link
              to="/publicar-vaga"
              className="ob-publish"
              onClick={() => setMenuAberto(false)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>

              Publicar vaga
            </Link>

          </div>
        </div>
      </nav>
    </header>
  );
}