import { useNavigate } from "react-router";
import {
    BriefcaseBusiness,
    ArrowLeft,
    ArrowRight,
    Building2,
    MapPin,
    FileText,
    CircleDollarSign,
    CheckCircle2,
    Lightbulb
} from "lucide-react";

import "./PublicarVaga.css";

function PublicarVaga() {

    const navigate = useNavigate();
    function salvar() {
    // Função reservada para a publicação da vaga.
}

function handleSubmit(e) {
    e.preventDefault();

    const formulario = e.currentTarget;
    const dados = new FormData(formulario);

    const campos = {
        empresa: "Nome da empresa",
        cargo: "Cargo",
        area: "Área de atuação",
        salario: "Salário",
        modelo: "Modelo de trabalho",
        tipo: "Tipo de vaga",
        localizacao: "Localização",
        descricao: "Descrição completa"
    };

    for (const campo in campos) {
        if (!dados.get(campo)?.trim()) {
            alert(`Preencha o campo: ${campos[campo]}`);
            formulario.elements.namedItem(campo).focus();
            return;
        }
    }

    salvar();

    alert("Vaga publicada com sucesso!");
    formulario.reset();
}

    return (
        <main className="publicar-page">

            <header className="publicar-header">

                <div className="publicar-logo">
                    <BriefcaseBusiness size={28} />
                    <span>openboard.</span>
                </div>

                <button
                    className="publicar-voltar"
                    onClick={() => navigate("/home")}
                >
                    <ArrowLeft size={18} />
                    Voltar para vagas
                </button>

            </header>

            <div className="publicar-content">

                <section className="publicar-intro">

                    <span className="publicar-tag">
                        CONECTE-SE COM NOVOS TALENTOS
                    </span>

                    <h1>Publique uma vaga.</h1>

                    <p>
                        Encontre as pessoas certas para construir
                        o futuro da sua empresa.
                    </p>

                </section>

                <div className="publicar-grid">

                    <form
                        className="publicar-form"
                        onSubmit={handleSubmit}
                    >

                        {/* Informações da vaga */}

                        <section className="publicar-section">

                            <div className="publicar-section-title">
                                <Building2 size={22} />

                                <div>
                                    <h2>Informações da vaga</h2>
                                    <p>Apresente sua empresa e a oportunidade.</p>
                                </div>
                            </div>

                            <div className="publicar-field">
                                <label htmlFor="empresa">
                                    Nome da empresa
                                </label>

                                <input
                                    id="empresa"
                                    name="empresa"
                                    type="text"
                                    placeholder="Ex.: Tec Solutions"
                                />
                            </div>

                            <div className="publicar-field">
                                <label htmlFor="cargo">
                                    Cargo
                                </label>

                                <input
                                    id="cargo"
                                    name="cargo"
                                    type="text"
                                    placeholder="Ex.: Desenvolvedor Front-end"
                                />
                            </div>

                            <div className="publicar-field">
                                <label htmlFor="area">
                                    Área de atuação
                                </label>

                                <select id="area" name="area" defaultValue="">
                                    <option value="">
                                        Selecione uma área
                                    </option>
                                    <option>Tecnologia</option>
                                    <option>Administrativo</option>
                                    <option>Financeiro</option>
                                    <option>Comercial</option>
                                    <option>Marketing</option>
                                    <option>Recursos Humanos</option>
                                    <option>Design</option>
                                    <option>Outros</option>
                                </select>
                            </div>

                        </section>

                        {/* Condições de trabalho */}

                        <section className="publicar-section">

                            <div className="publicar-section-title">

                                <CircleDollarSign size={22} />

                                <div>
                                    <h2>Condições de trabalho</h2>
                                    <p>Detalhe as características da oportunidade.</p>
                                </div>

                            </div>

                            <div className="publicar-fields-grid">

                                <div className="publicar-field">

                                    <label htmlFor="salario">
                                        Salário
                                    </label>

                                    <input
                                        id="salario"
                                        name="salario"
                                        type="text"
                                        placeholder="Ex.: R$ 5.000,00"
                                    />

                                </div>

                                <div className="publicar-field">

                                    <label htmlFor="modelo">
                                        Modelo de trabalho
                                    </label>

                                    <select id="modelo" name="modelo" defaultValue="">
                                        <option value="">Selecione</option>
                                        <option>Presencial</option>
                                        <option>Remoto</option>
                                        <option>Híbrido</option>
                                    </select>

                                </div>

                                <div className="publicar-field">

                                    <label htmlFor="tipo">
                                        Tipo de vaga
                                    </label>

                                    <select id="tipo" name="tipo" defaultValue="">
                                        <option value="">Selecione</option>
                                        <option>Efetivo</option>
                                        <option>Estágio</option>
                                        <option>Meio período</option>
                                    </select>

                                </div>

                                <div className="publicar-field">

                                    <label htmlFor="localizacao">
                                        Localização
                                    </label>

                                    <input
                                        id="localizacao"
                                        name="localizacao"
                                        type="text"
                                        placeholder="Ex.: Criciúma - SC"
                                    />

                                </div>

                            </div>

                        </section>

                        {/* Descrição da vaga */}

                        <section className="publicar-section">

                            <div className="publicar-section-title">

                                <FileText size={22} />

                                <div>
                                    <h2>Descrição da vaga</h2>
                                    <p>Conte mais sobre a oportunidade.</p>
                                </div>

                            </div>

                            <div className="publicar-field">

                                <label htmlFor="descricao">
                                    Descrição completa
                                </label>

                                <textarea
                                    id="descricao"
                                    name="descricao"
                                    rows={7}
                                    placeholder="Descreva as responsabilidades, requisitos, benefícios e demais informações da vaga..."
                                />

                            </div>

                        </section>

                        <div className="publicar-actions">

                            <button
                                type="button"
                                className="publicar-cancelar"
                                onClick={() => navigate("/home")}
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                className="publicar-submit"
                            >
                                Publicar vaga
                                <ArrowRight size={20} />
                            </button>

                        </div>

                    </form>

                    {/* Painel lateral */}

                    <aside className="publicar-sidebar">

                        <div className="publicar-tips">

                            <div className="publicar-tips-icon">
                                <Lightbulb size={26} />
                            </div>

                            <span className="publicar-tips-tag">
                                FAÇA A DIFERENÇA
                            </span>

                            <h2>
                                Grandes talentos começam com
                                <span> boas oportunidades.</span>
                            </h2>

                            <p>
                                Uma vaga bem apresentada ajuda
                                a atrair profissionais alinhados
                                às necessidades da sua empresa.
                            </p>

                            <div className="publicar-tip">
                                <CheckCircle2 size={20} />
                                Utilize um título claro e objetivo.
                            </div>

                            <div className="publicar-tip">
                                <CheckCircle2 size={20} />
                                Informe os requisitos da vaga.
                            </div>

                            <div className="publicar-tip">
                                <CheckCircle2 size={20} />
                                Destaque os benefícios oferecidos.
                            </div>

                            <div className="publicar-tip">
                                <CheckCircle2 size={20} />
                                Seja transparente sobre as condições.
                            </div>

                        </div>

                        <div className="publicar-info">

                            <MapPin size={22} />

                            <div>
                                <strong>Conexões sem fronteiras.</strong>
                                <p>
                                    Encontre talentos em diferentes
                                    lugares e áreas profissionais.
                                </p>
                            </div>

                        </div>

                    </aside>

                </div>

            </div>

            <footer className="publicar-footer">
                © 2026 OpenBoard — Conectando talentos.
            </footer>

        </main>
    );
}

export default PublicarVaga;