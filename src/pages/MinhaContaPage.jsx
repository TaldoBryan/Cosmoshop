import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/MinhaConta.css";

export default function MinhaContaPage() {
    const navigate = useNavigate();

    const [cliente] = useState(() => {
        const dados = sessionStorage.getItem("clienteLogado");

        if (!dados) return null;

        try {
            return JSON.parse(dados);
        } catch {
            return null;
        }
    });

    function handleLogout() {
        sessionStorage.removeItem("clienteLogado");
        navigate("/login");
    }

    if (!cliente) {
        return (
            <main className="conta-page">
                <section className="conta-container">
                    <h1>Você não está conectado!</h1>
                    <p>Entre na sua conta para visualizar seus dados.</p>
                    <Link to="/login" className="conta-button">
                        Fazer login
                    </Link>
                </section>
            </main>
        );
    }

    return (
        <main className="conta-page">
            <section className="conta-container">

                <div className="conta-header">
                    <span className="conta-icon">✦</span>
                    <h1>Minha Conta</h1>
                    <p>Bem-vindo(a), {cliente.nome}!</p>
                </div>

                <div className="conta-section">
                    <h2>Dados pessoais</h2>

                    <div className="conta-grid">
                        <div className="conta-info">
                            <span>Nome completo</span>
                            <p>{cliente.nome}</p>
                        </div>

                        <div className="conta-info">
                            <span>CPF</span>
                            <p>{cliente.cpf}</p>
                        </div>

                        <div className="conta-info">
                            <span>E-mail</span>
                            <p>{cliente.email}</p>
                        </div>

                        <div className="conta-info">
                            <span>Telefone</span>
                            <p>{cliente.telefone}</p>
                        </div>

                        <div className="conta-info">
                            <span>Data de nascimento</span>
                            <p>{cliente.nascimento}</p>
                        </div>
                    </div>
                </div>

                <div className="conta-section">
                    <h2>Endereço</h2>

                    <div className="conta-grid">
                        <div className="conta-info">
                            <span>CEP</span>
                            <p>{cliente.cep}</p>
                        </div>

                        <div className="conta-info">
                            <span>Rua</span>
                            <p>{cliente.rua}</p>
                        </div>

                        <div className="conta-info">
                            <span>Número</span>
                            <p>{cliente.numero}</p>
                        </div>

                        <div className="conta-info">
                            <span>Bairro</span>
                            <p>{cliente.bairro}</p>
                        </div>

                        <div className="conta-info">
                            <span>Cidade</span>
                            <p>{cliente.cidade}</p>
                        </div>

                        <div className="conta-info">
                            <span>UF</span>
                            <p>{cliente.uf}</p>
                        </div>
                    </div>
                </div>

                <div className="conta-acoes">
                    <Link to="/" className="conta-button">
                        Voltar à loja
                    </Link>

                    <Link to="/meus-pedidos" className="conta-button">
                         Meus pedidos
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="conta-button conta-sair"
                    >
                        Sair da conta
                    </button>
                </div>

            </section>
        </main>
    );
}
