import { useState } from "react";
import { Link, useParams } from "react-router";
import vagaList from "../data/vaga";
import "./DetalhesVaga.css";

function VagaDetalhe() {
    const { id } = useParams();
    const [candidaturas, setCandidaturas] = useState([]);

    const vaga = vagaList.find(item => item.id === Number(id));

    if (!vaga) {
        return (
            <main className="ob-detalhe-vaga">
                <div className="ob-detalhe-card">
                    <h1>Vaga não encontrada</h1>
                    <Link className="ob-detalhe-voltar" to="/home">
                        ← Voltar à página inicial
                    </Link>
                </div>
            </main>
        );
    }

    const iniciais = vaga.empresa
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(palavra => palavra.charAt(0))
        .join("")
        .toUpperCase();

    const local = [vaga.cidade, vaga.localizacao]
        .filter(Boolean)
        .join(" – ");

    const dados = [
        ["Faixa salarial", vaga.salario],
        ["Localização", local],
        ["Modelo de trabalho", vaga.modelo],
        ["Tipo de vaga", vaga.tipo],
        ["Área de atuação", vaga.area]
    ].filter(([, valor]) => valor);

    const candidaturaConfirmada = candidaturas.includes(vaga.id);

    function candidatar() {
        setCandidaturas(anteriores =>
            anteriores.includes(vaga.id)
                ? anteriores
                : [...anteriores, vaga.id]
        );
    }

    return (
        <main className="ob-detalhe-vaga">
            <Link className="ob-detalhe-voltar" to="/home">
                ← Voltar à página inicial
            </Link>

            <div className="ob-detalhe-layout">
                <article className="ob-detalhe-card">
                    <header className="ob-detalhe-cabecalho">
                        <span className="ob-detalhe-avatar" aria-hidden="true">
                            {iniciais}
                        </span>

                        <div>
                            <p className="ob-detalhe-empresa">{vaga.empresa}</p>
                            <h1>{vaga.cargo}</h1>

                            {vaga.tempo && (
                                <p className="ob-detalhe-tempo">
                                    Publicada há {vaga.tempo}
                                </p>
                            )}
                        </div>
                    </header>

                    <section className="ob-detalhe-descricao">
                        <h2>Sobre a vaga</h2>
                        <p>{vaga.descricao || "Descrição indisponível."}</p>
                    </section>
                </article>

                <aside className="ob-detalhe-card">
                    <h2>Resumo da vaga</h2>

                    <dl className="ob-detalhe-dados">
                        {dados.map(([rotulo, valor]) => (
                            <div key={rotulo}>
                                <dt>{rotulo}</dt>
                                <dd>{valor}</dd>
                            </div>
                        ))}
                    </dl>

                    <button
                        className="ob-detalhe-candidatar"
                        type="button"
                        onClick={candidatar}
                        disabled={candidaturaConfirmada}
                    >
                        {candidaturaConfirmada
                            ? "Candidatura confirmada"
                            : "Quero me candidatar"}
                    </button>

                    <div role="status">
                        {candidaturaConfirmada && (
                            <p className="ob-detalhe-confirmacao">
                                ✓ Sua candidatura para {vaga.cargo} foi
                                confirmada nesta demonstração.
                            </p>
                        )}
                    </div>
                </aside>
            </div>
        </main>
    );
}

export default VagaDetalhe;