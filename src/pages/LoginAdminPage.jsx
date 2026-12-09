import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiAdmin from "../services/apiAdmin";
import "../styles/LoginAdmin.css";

export default function LoginAdminPage() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");
    const [loading, setLoading] = useState(false);

    async function fazerLogin(e) {
        e.preventDefault();

        setErro("");
        setLoading(true);

        try {
            // Busca os administradores na API do Thales
            const response = await apiAdmin.get("/LoginAdmin");

            const administrador = response.data.find((admin) =>
                admin.email === email && admin.senha === senha
            );

            if (!administrador) {
                setErro("E-mail ou senha incorretos.");
                return;
            }

            // Não armazenamos a senha no navegador
            const adminLogado = {
                id: administrador.id,
                nome: administrador.nome,
                email: administrador.email
            };

            sessionStorage.setItem(
                "adminLogado",
                JSON.stringify(adminLogado)
            );

            navigate("/admin");

        } catch (error) {
            console.error("Erro ao realizar login:", error);
            setErro("Não foi possível conectar à API.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="login-admin-container">
            <div className="login-admin-card">

                <h1>CosmoShop <span>Admin</span></h1>

                <p>Entre para acessar o painel administrativo.</p>

                <form onSubmit={fazerLogin}>

                    <div className="login-admin-campo">
                        <label>E-mail</label>
                        <input
                            type="email"
                            placeholder="Digite seu e-mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="login-admin-campo">
                        <label>Senha</label>
                        <input
                            type="password"
                            placeholder="Digite sua senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                    </div>

                    {erro && (
                        <p className="login-admin-erro">{erro}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Entrando..." : "Entrar"}
                    </button>

                </form>

            </div>
        </main>
    );
}