import { useState } from "react";
import vagalist from "../data/vaga.js";
import VagaCard from "./VagaCard.jsx";
import "./Vagas.css";

const gruposFiltros = [
    {
        titulo: "Tipo de vaga",
        opcoes: ["Efetivo", "Estágio", "Meio período"]
    },
    {
        titulo: "Área de atuação",
        opcoes: ["Engenharia", "Design", "Gestão"]
    },
    {
        titulo: "Localização",
        opcoes: ["São Paulo", "Santa Catarina", "Rio Grande do Sul"]
    }
];

function Vagas() {

    const [filtros, setFiltros] = useState([]);

    function alterarFiltro(opcao) {
        setFiltros(anteriores =>
            anteriores.includes(opcao)
                ? anteriores.filter(filtro => filtro !== opcao)
                : [...anteriores, opcao]
        );
    }

    function limparFiltros() {
        setFiltros([]);
    }

    return (
        <section className="ob-vagas-layout" id="vagas">

            {/* Painel de filtros */}

            <aside className="ob-filtros">

                <div className="ob-filtros-header">

                    <h3>Filtros</h3>

                    <button
                        type="button"
                        onClick={limparFiltros}
                        className="ob-limpar-filtros"
                    >
                        Limpar
                    </button>

                </div>

                <p className="ob-filtros-descricao">
                    Personalize sua busca.
                </p>

                {gruposFiltros.map(grupo => (

                    <div
                        className="ob-filtro-grupo"
                        key={grupo.titulo}
                    >

                        <h4>{grupo.titulo}</h4>

                        {grupo.opcoes.map(opcao => (

                            <label
                                className="ob-filtro-opcao"
                                key={opcao}
                            >

                                <input
                                    type="checkbox"
                                    checked={filtros.includes(opcao)}
                                    onChange={() => alterarFiltro(opcao)}
                                />

                                <span>{opcao}</span>

                            </label>

                        ))}

                    </div>

                ))}

            </aside>

            {/* Listagem de vagas */}

            <main className="ob-vagas-lista">

                <div className="ob-vagas-header">

                    <div>

                        <span className="ob-vagas-label">
                            ENCONTRE SEU PRÓXIMO DESAFIO
                        </span>

                        <h2>Últimas vagas.</h2>

                        <p>
                            Explore as oportunidades disponíveis.
                        </p>

                    </div>

                    <div className="ob-vagas-contador">
                        <span className="ob-vagas-dot"></span>
                        {vagalist.length} vagas disponíveis
                    </div>

                </div>

                {vagalist.map(vaga => (

                    <VagaCard
                        key={vaga.id}
                        id={vaga.id}
                        empresa={vaga.empresa}
                        cargo={vaga.cargo}
                        salario={vaga.salario}
                        modelo={vaga.modelo}
                        tempo={vaga.tempo}
                    />

                ))}

            </main>

        </section>
    );
}

export default Vagas;