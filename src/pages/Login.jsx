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
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    // Validação do formulário
    function handleSubmit(e) {
        e.preventDefault();

        const novosErros = {};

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

        setErrors(novosErros);

        if (Object.keys(novosErros).length === 0) {
            navigate("/home");
        }
    }

    return (
        <main className="login-page">

            {/* Painel de apresentação */}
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

            {/* Painel do formulário */}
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
                                        setEmail(e.target.value);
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

                    {/* Opção de cadastro */}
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