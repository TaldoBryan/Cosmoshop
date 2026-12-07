import '../styles/Header.css';
import NavBar from './NavBar';

function Header() {
    return (
        <header className="header">
            <div className="header-container">

                <NavBar />

                <div className="logo">
                    <h1>CosmoShop</h1>
                </div>

                <div className="header-actions">
                    <button className="cart-button">
                        🛒
                    </button>
                </div>

            </div>
        </header>
    );
}

export default Header;