import { Link } from "react-router";
import "./Hero.css";

export default function Hero() {

  function explorarVagas() {
    document.getElementById("vagas")?.scrollIntoView({
      behavior: "smooth"
    });
  }

  return (
    <section className="ob-hero-section">
      <div className="ob-hero-container">

        <div className="ob-hero-content">

          <div className="ob-hero-badge">
            <span className="ob-hero-dot"></span>
            CONECTANDO TALENTOS À TECNOLOGIA
          </div>

          <h1>
            Sua próxima oportunidade
            <br />
            começa <span>aqui.</span>
          </h1>

          <p>
            Descubra oportunidades em startups e empresas de tecnologia.
            Conecte-se com empresas que valorizam seu talento e dê o próximo
            passo na sua carreira.
          </p>

          <div className="ob-hero-buttons">

            <button
              className="ob-hero-primary"
              onClick={explorarVagas}
            >
              Explorar vagas
              <span>→</span>
            </button>

            <Link
              to="/publicar-vaga"
              className="ob-hero-secondary"
            >
              + Publicar uma vaga
            </Link>

          </div>

          <div className="ob-hero-benefits">
            <span>✓ Oportunidades selecionadas</span>
            <span>✓ Candidatura simplificada</span>
            <span>✓ Empresas de tecnologia</span>
          </div>

        </div>
      </div>
    </section>
  );
}