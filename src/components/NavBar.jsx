import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/NavBar.css";

export default function NavBar() {
    const [menuAberto, setMenuAberto] = useState(false);

    function fecharMenu() {
        setMenuAberto(false);
    }

    return (
        <>
            <button
                onClick={() => setMenuAberto(!menuAberto)}
                className="menu-button"
            >
                ☰
            </button>

            <div
                className={`menu-overlay ${menuAberto ? "ativo" : ""}`}
                onClick={fecharMenu}
            />

            <nav className={`sidebar ${menuAberto ? "aberta" : ""}`}>
                <button
                    className="fechar-menu"
                    onClick={fecharMenu}
                >
                    ✕
                </button>

                <h2>Cosmos Shop</h2>

                <Link to="/" onClick={fecharMenu}>
                    Início
                </Link>

                <Link to="/produtos" onClick={fecharMenu}>
                    Produtos
                </Link>

                <Link to="/ofertas" onClick={fecharMenu}>
                    Ofertas
                </Link>

                <Link to="/conta" onClick={fecharMenu}>
                    Minha Conta
                </Link>
            </nav>
        </>
    );
}
