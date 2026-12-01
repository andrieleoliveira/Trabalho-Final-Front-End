import "./Depoimentos.css";

const depoimentos = [
    {
        id: 1,
        nome: "Lucas Vergara",
        cargo: "Software Engineer",
        empresa: "SATC",
        iniciais: "LV",
        texto: "Encontrei minha vaga atual navegando em um sábado. O processo de candidatura foi simples e rápido."
    },
    {
        id: 2,
        nome: "Mariana Costa",
        cargo: "Product Designer",
        empresa: "Tech Studio",
        iniciais: "MC",
        texto: "A OpenBoard facilitou minha busca por oportunidades que realmente combinavam com meu perfil profissional."
    },
    {
        id: 3,
        nome: "Pedro Almeida",
        cargo: "Tech Recruiter",
        empresa: "Connect Labs",
        iniciais: "PA",
        texto: "Encontramos profissionais qualificados de maneira muito mais prática. Uma excelente plataforma para recrutamento."
    }
];

function Depoimentos() {
    return (
        <div className="ob-depoimentos">

            {depoimentos.map((depoimento) => (
                <article
                    className="ob-depoimento-card"
                    key={depoimento.id}
                >

                    <div className="ob-depoimento-topo">
                        <span className="ob-aspas">“</span>
                        <span className="ob-estrelas">★★★★★</span>
                    </div>

                    <p className="ob-depoimento-texto">
                        {depoimento.texto}
                    </p>

                    <div className="ob-depoimento-autor">

                        <div className="ob-avatar">
                            {depoimento.iniciais}
                        </div>

                        <div className="ob-autor-info">
                            <strong>{depoimento.nome}</strong>
                            <span>
                                {depoimento.cargo} · {depoimento.empresa}
                            </span>
                        </div>

                    </div>

                </article>
            ))}

        </div>
    );
}

export default Depoimentos;