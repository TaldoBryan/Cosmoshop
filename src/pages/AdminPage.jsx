import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import "../styles/Admin.css";

export default function AdminPage() {
    const navigate = useNavigate();

    const [secaoAtiva, setSecaoAtiva] = useState("Dashboard");

    const adminLogado = JSON.parse(
        sessionStorage.getItem("adminLogado") || "null"
    );

    // Impede o acesso sem login
    if (!adminLogado) {
        return <Navigate to="/admin/login" replace />;
    }

    const secoes = [
        "Dashboard",
        "Produtos",
        "Clientes",
        "Pedidos"
    ];

    function sair() {
        sessionStorage.removeItem("adminLogado");
        navigate("/admin/login");
    }

    function renderizarConteudo() {
        switch (secaoAtiva) {
            case "Produtos":
                return (
                    <div className="admin-card">
                        <h2>Gerenciar Produtos</h2>
                        <p>
                            Aqui você poderá cadastrar, editar e excluir
                            produtos da loja.
                        </p>
                    </div>
                );

            case "Clientes":
                return (
                    <div className="admin-card">
                        <h2>Gerenciar Clientes</h2>
                        <p>
                            Aqui você poderá consultar os clientes
                            cadastrados.
                        </p>
                    </div>
                );

            case "Pedidos":
                return (
                    <div className="admin-card">
                        <h2>Gerenciar Pedidos</h2>
                        <p>
                            Aqui você poderá acompanhar os pedidos
                            realizados na loja.
                        </p>
                    </div>
                );

            default:
                return (
                    <>
                        <div className="admin-welcome">
                            <h2>Bem-vindo, {adminLogado.nome}!</h2>
                            <p>
                                Gerencie sua loja espacial por aqui.
                            </p>
                        </div>

                        <div className="admin-stats">

                            <div className="admin-card">
                                <span>Produtos</span>
                                <h3>Gerenciamento</h3>
                                <p>Controle seu catálogo.</p>
                            </div>

                            <div className="admin-card">
                                <span>Clientes</span>
                                <h3>Cadastros</h3>
                                <p>Consulte seus clientes.</p>
                            </div>

                            <div className="admin-card">
                                <span>Pedidos</span>
                                <h3>Vendas</h3>
                                <p>Acompanhe seus pedidos.</p>
                            </div>

                        </div>
                    </>
                );
        }
    }

    return (
        <main className="admin-container">

            <header className="admin-header">

                <div className="admin-logo">
                    <h1>
                        CosmoShop <span>Admin</span>
                    </h1>
                </div>

                <nav className="admin-nav">
                    {secoes.map((secao) => (
                        <button
                            key={secao}
                            className={
                                secaoAtiva === secao
                                    ? "admin-nav-active"
                                    : ""
                            }
                            onClick={() => setSecaoAtiva(secao)}
                        >
                            {secao}
                        </button>
                    ))}
                </nav>

                <button
                    className="admin-logout"
                    onClick={sair}
                >
                    Sair
                </button>

            </header>

            <section className="admin-content">
                {renderizarConteudo()}
            </section>

        </main>
    );
}