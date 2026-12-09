import '../styles/Header.css';
import NavBar from './NavBar';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function Header() {
    const [clienteLogado] = useState(() =>{
        return sessionStorage.getItem("clienteLogado");
});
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
                            Minha Conta
                        </Link>
                    ) : (
                        <Link to="/login" className="btn-login">
                            Entrar
                        </Link>
                    )}
                    <button className="cart-button">
                        🛒
                    </button>
                </div>

            </div>
        </header>
    );
}

export default Header;