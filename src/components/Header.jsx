
import '../styles/Header.css';
import NavBar from './NavBar';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import useCarrinho from '../hooks/useCarrinho';

function Header() {
    const { totalItens } = useCarrinho();

    const [clienteLogado, setClienteLogado] = useState(() => {
        const dados = sessionStorage.getItem("clienteLogado");
        return dados ? JSON.parse(dados) : null;
    });

    useEffect(() => {
        function atualizarLogin() {
            const dados = sessionStorage.getItem("clienteLogado");

            setClienteLogado(dados ? JSON.parse(dados) : null);
        }

        window.addEventListener('loginAtualizado', atualizarLogin);

        return () => {
            window.removeEventListener('loginAtualizado', atualizarLogin);
        };
    }, []);

    return (
        <header className="header">
            <div className="header-container">

                <NavBar />

                <Link to="/" className="logo">
                    <h1>CosmoShop</h1>
                </Link>

                <div className="header-actions">
                    {clienteLogado ? (
                        <Link to="/conta" className="btn-login">
                            Olá, {clienteLogado.nome}
                        </Link>
                    ) : (
                        <Link to="/login" className="btn-login">
                            Entrar
                        </Link>
                    )}

                    <Link to="/carrinho" className="cart-button" aria-label="Abrir carrinho">
                        🛒 {totalItens > 0 && <span>{totalItens}</span>}
                    </Link>
                </div>

            </div>
        </header>
    );
}

export default Header;
