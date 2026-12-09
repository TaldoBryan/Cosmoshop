import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Login.css";

export default function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();

        console.log("E-mail:", email);
        console.log("Senha:", senha);

        alert("Formulário enviado! Integração com a API pendente.");
    }

    return (
        <main className="login-page">
            <section className="login-container">

                <div className="login-header">
                    <span className="login-icon">✦</span>
                    <h1>Bem-vindo à CosmoShop</h1>
                    <p>Entre na sua conta e explore o universo!</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="login-campo">
                        <label htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="seuemail@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="login-campo">
                        <label htmlFor="senha">Senha</label>

                        <div className="login-senha">
                            <input
                                id="senha"
                                type={mostrarSenha ? "text" : "password"}
                                placeholder="Digite sua senha"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="mostrar-senha"
                                onClick={() => setMostrarSenha(!mostrarSenha)}
                            >
                                {mostrarSenha ? "Ocultar" : "Mostrar"}
                            </button>
                        </div>
                    </div>

                    <div className="login-opcoes">
                        <Link to="/recuperar-senha">
                            Esqueceu sua senha?
                        </Link>
                    </div>

                    <button type="submit" className="login-button">
                        Entrar
                    </button>

                    <div className="login-cadastro">
                        <p>Ainda não tem uma conta?</p>
                        <Link to="/cadastro">
                            Criar minha conta
                        </Link>
                    </div>

                </form>
            </section>
        </main>
    );
}