import { Link } from "react-router";
import "./Footer.css";

function Footer() {
    return (
        <footer className="ob-footer">

            <div className="ob-footer-container">

                {/* Identidade da empresa */}
                <div className="ob-footer-brand">

                    <Link to="/home" className="ob-footer-logo">
                        <span className="ob-footer-icon">
                            <svg
                                width="26"
                                height="26"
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

                    <p>
                        Conectamos grandes talentos a grandes oportunidades.
                        Encontre seu próximo passo no mundo da tecnologia.
                    </p>

                </div>

                {/* Candidatos */}
                <div className="ob-footer-column">
                    <h3>Para candidatos</h3>

                    <Link to="/home">Início</Link>
                    <Link to="/home#vagas">Explorar vagas</Link>
                    <Link to="/cadastro">Criar conta</Link>
                    <Link to="/">Entrar</Link>
                </div>

                {/* Empresas */}
                <div className="ob-footer-column">
                    <h3>Para empresas</h3>

                    <Link to="/publicar-vaga">Publicar uma vaga</Link>
                    <Link to="/cadastro">Criar conta</Link>
                </div>

                {/* Institucional */}
                <div className="ob-footer-column">
                    <h3>OpenBoard</h3>

                    <Link to="/home#sobre">Sobre nós</Link>
                    <Link to="/home#depoimentos">Depoimentos</Link>
                </div>

            </div>

            {/* Parte inferior */}
            <div className="ob-footer-bottom">

                <p>
                    © {new Date().getFullYear()} OpenBoard.
                    Todos os direitos reservados.
                </p>

                <div className="ob-footer-status">
                    <span className="ob-footer-dot"></span>
                    Conectando pessoas e oportunidades.
                </div>

            </div>

        </footer>
    );
}

export default Footer;