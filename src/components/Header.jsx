import '../styles/Header.css';
import NavBar from './NavBar';
import { Link } from 'react-router-dom';

function Header() {
    return (
        <header className="header">
            <div className="header-container">

                <NavBar />

                <Link to="/" className="logo">
                    <h1>CosmoShop</h1>
                </Link>
                <div className="header-actions">
                    <Link to="/cadastro" className="btn-cadastro">
                        Criar conta
                    </Link>
                    <button className="cart-button">
                        🛒
                    </button>
                </div>

            </div>
        </header>
    );
}

export default Header;