import { Link } from "react-router";
//icons do lucide-react
import {
    BriefcaseBusiness,
    ArrowLeft,
    Compass
} from "lucide-react";

import "./Page404.css";

function Page404() {
    return (
        <main className="not-found-page">

            <header className="not-found-header">
                <BriefcaseBusiness size={28} />
                <span>openboard.</span>
            </header>

            <section className="not-found-content">

                <div className="not-found-icon">
                    <Compass size={36} />
                </div>

                <span className="not-found-code">404</span>

                <span className="not-found-tag">
                    FORA DA ROTA
                </span>

                <h1>Página não encontrada.</h1>

                <p>
                    Parece que você chegou a um caminho
                    que não existe. Mas ainda há muitas
                    oportunidades esperando por você.
                </p>

                <Link to="/home" className="not-found-button">
                    <ArrowLeft size={19} />
                    Voltar para vagas
                </Link>

            </section>

            <footer className="not-found-footer">
                © 2026 OpenBoard — Conectando talentos.
            </footer>

        </main>
    );
}

export default Page404;