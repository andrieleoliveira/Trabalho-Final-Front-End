import { Link } from "react-router";
import "./VagaCard.css";

function VagaCard({
    id,
    empresa,
    cargo,
    salario,
    modelo,
    tempo,
    area,
    tipo,
    cidade,
    localizacao,
    descricao
}) {

    const iniciais = empresa
        .split(" ")
        .slice(0, 2)
        .map(palavra => palavra.charAt(0))
        .join("")
        .toUpperCase();

    return (

        <article className="ob-vaga-card">

            <div className="ob-vaga-avatar">
                {iniciais}
            </div>

            <div className="ob-vaga-info">

                <span className="ob-vaga-empresa">
                    {empresa}
                </span>

                <h3 className="ob-vaga-cargo">
                    {cargo}
                </h3>

                <span className="ob-vaga-salario">
                    {salario}
                </span>

                <div className="ob-vaga-tags">

                    <span className="ob-vaga-tag">
                        {modelo}
                    </span>

                    {tipo && (
                        <span className="ob-vaga-tag">
                            {tipo}
                        </span>
                    )}

                    {area && (
                        <span className="ob-vaga-tag">
                            {area}
                        </span>
                    )}

                </div>

                {localizacao && (

                    <p className="ob-vaga-localizacao">
                        {cidade
                            ? `${cidade} - ${localizacao}`
                            : localizacao}
                    </p>

                )}

                {descricao && (

                    <p className="ob-vaga-descricao">
                        {descricao}
                    </p>

                )}

            </div>

            <div className="ob-vaga-actions">

                <span className="ob-vaga-tempo">
                    Publicada há {tempo}
                </span>

                <Link
                    to={`/vaga/${id}`}
                    className="ob-vaga-button"
                >
                    Ver oportunidade
                    <span>↗</span>
                </Link>

            </div>

        </article>

    );

}

export default VagaCard;