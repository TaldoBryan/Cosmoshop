import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/AdminLogin.css";

export default function AdminLoginPage() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();

        // A autenticação administrativa será integrada posteriormente.
        alert("Formulário enviado! Autenticação pendente.");
    }

    return (
        <main className="admin-login-page">
            <section className="admin-login-container">

                <div className="admin-login-header">
                    <span className="admin-icon">✦</span>

                    <span className="admin-tag">
                        ÁREA RESTRITA
                    </span>

                    <h1>Painel Administrativo</h1>

                    <p>
                        Acesse sua conta para gerenciar a CosmoShop.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="admin-campo">
                        <label htmlFor="admin-email">
                            E-mail administrativo
                        </label>

                        <input
                            id="admin-email"
                            type="email"
                            placeholder="admin@cosmoshop.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="admin-campo">
                        <label htmlFor="admin-senha">
                            Senha
                        </label>

                        <div className="admin-senha">
                            <input
                                id="admin-senha"
                                type={mostrarSenha ? "text" : "password"}
                                placeholder="Digite sua senha"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setMostrarSenha(!mostrarSenha)}
                            >
                                {mostrarSenha ? "Ocultar" : "Mostrar"}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="admin-login-button">
                        Acessar painel
                    </button>

                </form>

                <div className="admin-voltar">
                    <Link to="/">
                        ← Voltar para a CosmoShop
                    </Link>
                </div>

            </section>
        </main>
    );
}
