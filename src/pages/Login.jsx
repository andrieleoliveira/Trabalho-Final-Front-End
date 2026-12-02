import { useState } from "react";
import { useNavigate } from "react-router";

import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    BriefcaseBusiness,
    Check,
    UserPlus
} from "lucide-react";

import "./Login.css";

function Login() {

    // O useState armazena os dados digitados e permite
    // atualizar a interface conforme o usuário interage.
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    /*
        Criei esse estado para permitir que o usuário
        confira a senha digitada quando necessário.

        Utilizei um booleano porque existem apenas duas
        possibilidades: mostrar ou ocultar a senha.

        Inicia como false para manter a senha oculta.
    */
    const [showPassword, setShowPassword] = useState(false);

    // Armazena as mensagens de erro de cada campo.
    const [errors, setErrors] = useState({});

    /*
        Utilizei o useNavigate, do React Router, para navegar
        entre as páginas sem recarregar toda a aplicação.

        No login, permite direcionar o usuário para a Home
        após as validações ou para a página de cadastro.
    */
    const navigate = useNavigate();

    /*
        Essa função foi criada para centralizar as validações
        do formulário antes de permitir o acesso à plataforma.

        Verifico se os campos foram preenchidos, se o e-mail
        possui um formato válido e se a senha atende ao
        tamanho mínimo definido.

        Dessa forma, consigo organizar as regras em uma única
        função e apresentar mensagens específicas para cada erro.
    */
    function handleSubmit(e) {

        // O e representa o evento de envio do formulário.
        // O preventDefault impede o recarregamento da página.
        e.preventDefault();

        // Objeto temporário para armazenar os erros encontrados
        // a cada nova tentativa de login.
        const novosErros = {};

        // O trim remove espaços do início e do final,
        // evitando que campos com apenas espaços sejam aceitos.
        if (!email.trim()) {
            novosErros.email = "Informe seu e-mail.";

        // Utilizei Regex para verificar o formato básico do e-mail.
        // O test retorna true ou false, e o ! inverte o resultado
        // para identificar quando o formato é inválido.
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            novosErros.email = "Informe um e-mail válido.";
        }

        if (!password.trim()) {
            novosErros.password = "Informe sua senha.";

        // O length retorna a quantidade de caracteres da senha.
        // Defini seis caracteres como regra mínima de validação.
        } else if (password.length < 6) {
            novosErros.password = "A senha deve possuir pelo menos 6 caracteres.";
        }

        // Atualiza o estado dos erros para apresentar
        // as mensagens nos respectivos campos.
        setErrors(novosErros);

        /*
            O Object.keys retorna as chaves do objeto,
            e o length verifica quantas chaves existem.

            Se o resultado for zero, nenhuma validação
            encontrou erros e o usuário pode prosseguir.

            Utilizei novosErros diretamente porque a atualização
            do estado pelo setErrors pode não ser imediata.
        */
        if (Object.keys(novosErros).length === 0) {

            // Login simulado, sem autenticação em banco de dados.
            // Redireciona para a Home sem recarregar a aplicação.
            navigate("/home");
        }
    }

    return (
        <main className="login-page">

            <section className="login-presentation">

                <div className="login-logo">
                    <BriefcaseBusiness size={28} />
                    <span>openboard.</span>
                </div>

                <div className="login-introduction">

                    <span className="login-tag">
                        O PRÓXIMO PASSO É SEU
                    </span>

                    <h1>
                        Grandes carreiras começam com
                        <span> uma oportunidade.</span>
                    </h1>

                    <p>
                        Encontre o lugar certo para o seu talento.
                    </p>

                    <div className="login-job-card">
                        <div className="login-company-icon">
                            D
                        </div>

                        <div>
                            <h3>Desenvolvedor Front-end</h3>
                            <p>Design & Tecnologia</p>
                            <span>Remoto · CLT</span>
                        </div>
                    </div>

                    <div className="login-opportunity-card">
                        <Check size={24} />

                        <div>
                            <strong>Seu futuro começa aqui.</strong>
                            <p>Explore novas possibilidades.</p>
                        </div>
                    </div>

                </div>

                <p className="login-slogan">
                    Pessoas. Talentos. Possibilidades.
                </p>

            </section>

            <section className="login-access">

                <span className="login-platform">
                    YOUR NEXT MOVE
                </span>

                <div className="login-form-container">

                    <span className="login-welcome">
                        SUA CARREIRA, SUAS ESCOLHAS
                    </span>

                    <h2>Acesse sua conta.</h2>

                    <p className="login-description">
                        Encontre oportunidades que combinam com você.
                    </p>

                    {/* O onSubmit executa a função handleSubmit.
                        O noValidate desativa a validação padrão do navegador
                        para utilizar as mensagens personalizadas. */}
                    <form
                        className="login-form"
                        onSubmit={handleSubmit}
                        noValidate
                    >

                        <div className="login-field">

                            <label htmlFor="email">E-mail</label>

                            <div className={`login-input ${errors.email ? "login-input-error" : ""}`}>
                                <Mail size={19} />

                                <input
                                    id="email"
                                    value={email}
                                    onChange={(e) => {

                                        // Captura o valor digitado pelo usuário.
                                        setEmail(e.target.value);

                                        // O spread (...) preserva os demais erros
                                        // e limpa apenas a mensagem do e-mail.
                                        setErrors((prev) => ({
                                            ...prev,
                                            email: ""
                                        }));
                                    }}
                                    type="email"
                                    placeholder="seu@email.com"
                                    autoComplete="email"
                                    aria-invalid={!!errors.email}
                                    aria-describedby={errors.email ? "email-error" : undefined}
                                />
                            </div>

                            {/* O operador && exibe a mensagem
                                somente quando existe um erro. */}
                            {errors.email && (
                                <span id="email-error" className="login-error-message" role="alert">
                                    {errors.email}
                                </span>
                            )}
                        </div>

                        <div className="login-field">

                            <label htmlFor="password">Senha</label>

                            <div className={`login-input ${errors.password ? "login-input-error" : ""}`}>
                                <Lock size={19} />

                                {/*
                                    Utilizei um operador ternário para
                                    alterar o tipo do campo de senha.

                                    Se showPassword for true, o tipo text
                                    permite visualizar os caracteres.

                                    Se for false, o tipo password
                                    mantém os caracteres ocultos.

                                    Dessa forma, consigo controlar a
                                    visibilidade utilizando o mesmo input.
                                */}
                                <input
                                    id="password"
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);

                                        setErrors((prev) => ({
                                            ...prev,
                                            password: ""
                                        }));
                                    }}
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Digite sua senha"
                                    autoComplete="current-password"
                                    aria-invalid={!!errors.password}
                                    aria-describedby={errors.password ? "password-error" : undefined}
                                />

                                {/*
                                    O setShowPassword atualiza o estado
                                    responsável pela visibilidade da senha.

                                    O operador ! inverte o valor atual:
                                    true passa para false e vice-versa.

                                    Utilizei type="button" para evitar
                                    que esse clique envie o formulário.
                                */}
                                <button
                                    type="button"
                                    className="login-password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>

                            {errors.password && (
                                <span id="password-error" className="login-error-message" role="alert">
                                    {errors.password}
                                </span>
                            )}
                        </div>

                        <button type="submit" className="login-submit">
                            Entrar na plataforma
                            <ArrowRight size={20} />
                        </button>

                    </form>

                    <div className="login-divider">
                        <span>Primeira vez por aqui?</span>
                    </div>

                    <button
                        type="button"
                        className="login-register"
                        onClick={() => navigate("/cadastro")}
                    >
                        <UserPlus size={19} />
                        Criar minha conta
                    </button>

                </div>

                <footer className="login-footer">
                    © 2026 OpenBoard — Conectando talentos.
                </footer>

            </section>

        </main>
    );
}

export default Login;