import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Login.css";

export default function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mensagem, setMensagem] = useState("");
    const [carregando, setCarregando] = useState(false);

    const navigate = useNavigate()

   async function handleSubmit(e) {
            e.preventDefault();

            try {
                setCarregando(true);
                setMensagem("");

                const response = await api.get("/cliente");

                const clienteEncontrado = response.data.find((cliente) => {
                    return (
                        cliente.email.toLowerCase() === email.trim().toLowerCase() &&
                        cliente.senha === senha
                    );
                });

            if (!clienteEncontrado) {
                setMensagem("E-mail ou senha incorretos!");
                return;
            }

            // Não armazenamos a senha na sessão
            const { senha: senhaCliente, ...dadosCliente } = clienteEncontrado;

            sessionStorage.setItem(
                "clienteLogado",
                JSON.stringify(dadosCliente)
            );
            window.dispatchEvent(new Event('loginAtualizado'));

            setMensagem("Login realizado com sucesso!");

            navigate("/conta");

        } catch (erro) {
            console.error("Erro ao realizar login:", erro);
            setMensagem("Erro ao conectar com o servidor.");

        } finally {
            setCarregando(false);
        }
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
                    
                    {mensagem && (
                        <p className="login-mensagem">{mensagem}</p>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={carregando}
                    >
                        {carregando ? "Entrando..." : "Entrar"}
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