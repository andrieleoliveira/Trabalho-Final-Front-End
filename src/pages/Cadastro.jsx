import { useState } from "react";
import { useNavigate } from "react-router";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    BriefcaseBusiness,
    Check,
    ArrowLeft
} from "lucide-react";

import "./Login.css";
import "./Cadastro.css";

function Cadastro() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    // Limpa o erro quando o usuário altera o campo
    function limparErro(campo) {
        setErrors((prev) => ({
            ...prev,
            [campo]: ""
        }));
    }

    // Validação do cadastro
    function handleSubmit(e) {
        e.preventDefault();

        const novosErros = {};

        if (!nome.trim()) {
            novosErros.nome = "Informe seu nome completo.";
        }

        if (!email.trim()) {
            novosErros.email = "Informe seu e-mail.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            novosErros.email = "Informe um e-mail válido.";
        }

        if (!password.trim()) {
            novosErros.password = "Informe sua senha.";
        } else if (password.length < 6) {
            novosErros.password = "A senha deve possuir pelo menos 6 caracteres.";
        }

        if (!confirmPassword.trim()) {
            novosErros.confirmPassword = "Confirme sua senha.";
        } else if (password !== confirmPassword) {
            novosErros.confirmPassword = "As senhas não coincidem.";
        }

        setErrors(novosErros);

        if (Object.keys(novosErros).length === 0) {
            alert("Cadastro simulado realizado com sucesso!");
            navigate("/");
        }
    }

    return (
        <main className="login-page cadastro-page">

            {/* Painel de apresentação */}
            <section className="login-presentation">

                <div className="login-logo">
                    <BriefcaseBusiness size={28} />
                    <span>openboard.</span>
                </div>

                <div className="login-introduction">

                    <span className="login-tag">
                        UM NOVO COMEÇO
                    </span>

                    <h1>
                        O próximo capítulo da sua carreira
                        <span> começa aqui.</span>
                    </h1>

                    <p>
                        Crie sua conta e descubra novas oportunidades.
                    </p>

                    <div className="cadastro-beneficios">

                        <div className="cadastro-beneficio">
                            <Check size={20} />
                            <span>
                                Explore vagas de diferentes áreas.
                            </span>
                        </div>

                        <div className="cadastro-beneficio">
                            <Check size={20} />
                            <span>
                                Encontre oportunidades para o seu perfil.
                            </span>
                        </div>

                        <div className="cadastro-beneficio">
                            <Check size={20} />
                            <span>
                                Dê o próximo passo na sua carreira.
                            </span>
                        </div>

                    </div>

                </div>

                <p className="login-slogan">
                    Pessoas. Talentos. Possibilidades.
                </p>

            </section>

            {/* Painel de cadastro */}
            <section className="login-access">

                <span className="login-platform">
                    YOUR NEXT MOVE
                </span>

                <div className="login-form-container cadastro-container">

                    <span className="login-welcome">
                        FAÇA PARTE DO OPENBOARD
                    </span>

                    <h2>Crie sua conta.</h2>

                    <p className="login-description">
                        Preencha seus dados para começar.
                    </p>

                    <form
                        className="login-form cadastro-form"
                        onSubmit={handleSubmit}
                        noValidate
                    >

                        {/* Nome completo */}
                        <div className="login-field">

                            <label htmlFor="nome">
                                Nome completo
                            </label>

                            <div className={`login-input ${errors.nome ? "login-input-error" : ""}`}>
                                <User size={19} />

                                <input
                                    id="nome"
                                    type="text"
                                    value={nome}
                                    onChange={(e) => {
                                        setNome(e.target.value);
                                        limparErro("nome");
                                    }}
                                    placeholder="Digite seu nome completo"
                                    autoComplete="name"
                                    aria-invalid={!!errors.nome}
                                    aria-describedby={errors.nome ? "nome-error" : undefined}
                                />
                            </div>

                            {errors.nome && (
                                <span id="nome-error" className="login-error-message" role="alert">
                                    {errors.nome}
                                </span>
                            )}

                        </div>

                        {/* E-mail */}
                        <div className="login-field">

                            <label htmlFor="email">
                                E-mail
                            </label>

                            <div className={`login-input ${errors.email ? "login-input-error" : ""}`}>
                                <Mail size={19} />

                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        limparErro("email");
                                    }}
                                    placeholder="seu@email.com"
                                    autoComplete="email"
                                    aria-invalid={!!errors.email}
                                    aria-describedby={errors.email ? "email-error" : undefined}
                                />
                            </div>

                            {errors.email && (
                                <span id="email-error" className="login-error-message" role="alert">
                                    {errors.email}
                                </span>
                            )}

                        </div>

                        {/* Senha */}
                        <div className="login-field">

                            <label htmlFor="password">
                                Senha
                            </label>

                            <div className={`login-input ${errors.password ? "login-input-error" : ""}`}>
                                <Lock size={19} />

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        limparErro("password");
                                        limparErro("confirmPassword");
                                    }}
                                    placeholder="Crie uma senha"
                                    autoComplete="new-password"
                                    aria-invalid={!!errors.password}
                                    aria-describedby={errors.password ? "password-error" : undefined}
                                />

                                <button
                                    type="button"
                                    className="login-password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />}
                                </button>
                            </div>

                            {errors.password && (
                                <span id="password-error" className="login-error-message" role="alert">
                                    {errors.password}
                                </span>
                            )}

                        </div>

                        {/* Confirmação de senha */}
                        <div className="login-field">

                            <label htmlFor="confirmPassword">
                                Confirme sua senha
                            </label>

                            <div className={`login-input ${errors.confirmPassword ? "login-input-error" : ""}`}>
                                <Lock size={19} />

                                <input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={confirmPassword}
                                    onChange={(e) => {
                                        setConfirmPassword(e.target.value);
                                        limparErro("confirmPassword");
                                    }}
                                    placeholder="Digite sua senha novamente"
                                    autoComplete="new-password"
                                    aria-invalid={!!errors.confirmPassword}
                                    aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
                                />

                                <button
                                    type="button"
                                    className="login-password-toggle"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    aria-label={showConfirmPassword ? "Ocultar confirmação de senha" : "Mostrar confirmação de senha"}
                                >
                                    {showConfirmPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />}
                                </button>
                            </div>

                            {errors.confirmPassword && (
                                <span id="confirm-error" className="login-error-message" role="alert">
                                    {errors.confirmPassword}
                                </span>
                            )}

                        </div>

                        <button
                            type="submit"
                            className="login-submit"
                        >
                            Criar minha conta
                            <ArrowRight size={20} />
                        </button>

                    </form>

                    <div className="login-divider">
                        <span>Já possui uma conta?</span>
                    </div>

                    <button
                        type="button"
                        className="login-register"
                        onClick={() => navigate("/")}
                    >
                        <ArrowLeft size={19} />
                        Voltar para o login
                    </button>

                </div>

                <footer className="login-footer">
                    © 2026 OpenBoard — Conectando talentos.
                </footer>

            </section>

        </main>
    );
}

export default Cadastro;