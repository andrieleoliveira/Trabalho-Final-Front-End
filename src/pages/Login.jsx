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

    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        navigate("/home");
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

                    <form className="login-form" onSubmit={handleSubmit}>

                        <div className="login-field">
                            <label htmlFor="email">E-mail</label>

                            <div className="login-input">
                                <Mail size={19} />

                                <input
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    type="email"
                                    placeholder="seu@email.com"
                                    autoComplete="email"
                                />
                            </div>
                        </div>

                        <div className="login-field">
                            <label htmlFor="password">Senha</label>

                            <div className="login-input">
                                <Lock size={19} />

                                <input
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Digite sua senha"
                                    autoComplete="current-password"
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