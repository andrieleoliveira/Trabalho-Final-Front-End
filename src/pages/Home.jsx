import Header from '../components/Header'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import Depoimentos from '../components/Depoimentos'
import Vagas from '../components/Vagas'
import News from '../components/News'
import '../App.css'

function Home() {
  return (
    <div>

      <Header />

      {/* Apresentação principal */}

      <div id="sobre">
        <Hero />
      </div>

      {/* Listagem de vagas */}

        <Vagas />

      {/* Newsletter */}

      <section className="ob-newsletter" id="newsletter">
        <h2>Vagas novas, toda quinta-feira.</h2>

        <p>
          Um resumo das melhores oportunidades direto no seu inbox.
        </p>

        <News />
      </section>

      {/* Depoimentos */}

      <section className="ob-testimonials" id="depoimentos">
        <h2>Quem já usa o OpenBoard.</h2>

        <p>
          Depoimentos de recrutadores e candidatos que já
          fecharam vaga por aqui.
        </p>

        <Depoimentos />
      </section>

      {/* Rodapé */}

      <Footer />

    </div>
  )
}

export default Home