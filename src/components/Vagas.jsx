import { useState } from "react";
import vagalist from "../data/vaga.js";
import VagaCard from "./VagaCard.jsx";
import "./Vagas.css";

const gruposFiltros = [
    {
        titulo: "Tipo de vaga",
        campo: "tipo"
    },
    {
        titulo: "Área de atuação",
        campo: "area"
    },
    {
        titulo: "Localização",
        campo: "localizacao",
        opcoesExtras: ["Bahia"]
    }
];

const salarioMinimo = Math.min(
    ...vagalist.map(vaga => vaga.salarioMin)
);

const salarioMaximo = Math.max(
    ...vagalist.map(vaga => vaga.salarioMax)
);

function formatarSalario(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 0
    });
}

function Vagas() {

    const [filtros, setFiltros] = useState({
        tipo: [],
        area: [],
        localizacao: []
    });

    const [minimo, setMinimo] = useState(salarioMinimo);
    const [maximo, setMaximo] = useState(salarioMaximo);
    const [paginaAtual, setPaginaAtual] = useState(1);

    const vagasPorPagina = 5;

    function alterarFiltro(campo, opcao) {

    setPaginaAtual(1);

    setFiltros(anteriores => ({

        ...anteriores,

        [campo]: anteriores[campo].includes(opcao)

            ? anteriores[campo].filter(
                filtro => filtro !== opcao
            )

            : [...anteriores[campo], opcao]

    }));

}

    function limparFiltros() {

    setFiltros({
        tipo: [],
        area: [],
        localizacao: []
    });

    setMinimo(salarioMinimo);
    setMaximo(salarioMaximo);
    setPaginaAtual(1);

}

    const vagasFiltradas = vagalist.filter(vaga => {

        const correspondeTipo =
            filtros.tipo.length === 0 ||
            filtros.tipo.includes(vaga.tipo);

        const correspondeArea =
            filtros.area.length === 0 ||
            filtros.area.includes(vaga.area);

        const correspondeLocalizacao =
            filtros.localizacao.length === 0 ||
            filtros.localizacao.includes(vaga.localizacao);

        const correspondeSalario =
            vaga.salarioMax >= minimo &&
            vaga.salarioMin <= maximo;

        return (
            correspondeTipo &&
            correspondeArea &&
            correspondeLocalizacao &&
            correspondeSalario
        );

    });

    const totalPaginas = Math.ceil(
    vagasFiltradas.length / vagasPorPagina
);

const indiceInicial =
    (paginaAtual - 1) * vagasPorPagina;

const vagasDaPagina = vagasFiltradas.slice(
    indiceInicial,
    indiceInicial + vagasPorPagina
);

function mudarPagina(novaPagina) {

    setPaginaAtual(novaPagina);

    document.getElementById("vagas")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

    const percentualMinimo =
        ((minimo - salarioMinimo) /
        (salarioMaximo - salarioMinimo)) * 100;

    const percentualMaximo =
        ((maximo - salarioMinimo) /
        (salarioMaximo - salarioMinimo)) * 100;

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

                {/* Filtro salarial */}

                <div className="ob-filtro-grupo">

                    <h4>Faixa salarial</h4>

                    <div className="ob-salario-valores">

                        <span>
                            {formatarSalario(minimo)}
                        </span>

                        <span>
                            {formatarSalario(maximo)}
                        </span>

                    </div>

                    <div className="ob-range-container">

                        <div className="ob-range-trilho"></div>

                        <div
                            className="ob-range-progresso"
                            style={{
                                left: `${percentualMinimo}%`,
                                right: `${100 - percentualMaximo}%`
                            }}
                        ></div>

                        <input
                            type="range"
                            aria-label="Salário mínimo"
                            min={salarioMinimo}
                            max={salarioMaximo}
                            step={100}
                            value={minimo}
                            onChange={evento => {
                                setMinimo(
                                    Math.min(
                                        Number(evento.target.value),
                                        maximo - 100
                                    )
                                );
                                setPaginaAtual(1);
                            }}
                        />

                        <input
                            type="range"
                            aria-label="Salário máximo"
                            min={salarioMinimo}
                            max={salarioMaximo}
                            step={100}
                            value={maximo}
                            onChange={evento => {
                                setMaximo(
                                    Math.max(
                                        Number(evento.target.value),
                                        minimo + 100
                                    )
                                );
                                setPaginaAtual(1);
                            }}
                        />

                    </div>

                    <p className="ob-salario-legenda">
                        Arraste para ajustar os valores.
                    </p>

                </div>

                {/* Demais filtros */}

                {gruposFiltros.map(grupo => {

                    const opcoes = [
                        ...new Set([
                            ...vagalist.map(vaga => vaga[grupo.campo]),
                            ...(grupo.opcoesExtras || [])
                        ])
                    ].sort((a, b) => a.localeCompare(b, "pt-BR"));

                    return (

                        <div
                            className="ob-filtro-grupo"
                            key={grupo.campo}
                        >

                            <h4>{grupo.titulo}</h4>

                            {opcoes.map(opcao => (

                                <label
                                    className="ob-filtro-opcao"
                                    key={opcao}
                                >

                                    <input
                                        type="checkbox"
                                        checked={
                                            filtros[grupo.campo]
                                                .includes(opcao)
                                        }
                                        onChange={() =>
                                            alterarFiltro(
                                                grupo.campo,
                                                opcao
                                            )
                                        }
                                    />

                                    <span>{opcao}</span>

                                </label>

                            ))}

                        </div>

                    );

                })}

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

                    <div
                        className="ob-vagas-contador"
                        aria-live="polite"
                    >

                        <span className="ob-vagas-dot"></span>

                        {vagasFiltradas.length}

                        {vagasFiltradas.length === 1
                            ? " vaga encontrada"
                            : " vagas encontradas"}

                    </div>

                </div>

                {vagasFiltradas.length > 0 ? (

                    vagasDaPagina.map(vaga => (

                        <VagaCard
                            key={vaga.id}
                            {...vaga}
                        />

                    ))

                ) : (

                    <div className="ob-vagas-vazio">

                        <span className="ob-vazio-icone">
                            🔍
                        </span>

                        <h3>Nenhuma vaga encontrada</h3>

                        <p>
                            Não encontramos oportunidades que correspondam
                            aos filtros selecionados.
                            <br />
                            Tente ajustar suas preferências para encontrar
                            novas oportunidades.
                        </p>

                        <button
                            type="button"
                            onClick={limparFiltros}
                        >
                            Limpar filtros
                        </button>

                    </div>

                )}

                {totalPaginas > 1 && (

    <nav
        className="ob-paginacao"
        aria-label="Paginação de vagas"
    >

        <button
            type="button"
            className="ob-paginacao-seta"
            disabled={paginaAtual === 1}
            onClick={() => mudarPagina(paginaAtual - 1)}
            aria-label="Página anterior"
        >
            ←
        </button>

        {Array.from(
            { length: totalPaginas },
            (_, indice) => indice + 1
        ).map(pagina => (

            <button
                type="button"
                key={pagina}
                className={`ob-paginacao-numero ${
                    paginaAtual === pagina
                        ? "ob-paginacao-ativa"
                        : ""
                }`}
                onClick={() => mudarPagina(pagina)}
                aria-current={
                    paginaAtual === pagina
                        ? "page"
                        : undefined
                }
            >
                {pagina}
            </button>

        ))}

        <button
            type="button"
            className="ob-paginacao-seta"
            disabled={paginaAtual === totalPaginas}
            onClick={() => mudarPagina(paginaAtual + 1)}
            aria-label="Próxima página"
        >
            →
        </button>

    </nav>

)}

{vagasFiltradas.length > 0 && (

    <p className="ob-paginacao-info">

        Mostrando {indiceInicial + 1}–
        {Math.min(
            indiceInicial + vagasPorPagina,
            vagasFiltradas.length
        )} de {vagasFiltradas.length} vagas

    </p>

)}

            </main>

        </section>

    );

}

export default Vagas;