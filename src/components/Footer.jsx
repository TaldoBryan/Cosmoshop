import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        CosmoShop <span>✦</span>
                    </Link>

                    <p>
                        Explore o universo sem sair de casa.
                        Produtos incríveis para quem é apaixonado pelo espaço!
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Navegação</h3>
                    <Link to="/">Início</Link>
                    <Link to="/departamentos">Departamentos</Link>
                    <Link to="/ofertas">Ofertas</Link>
                    <Link to="/login">Minha Conta</Link>
                </div>

                <div className="footer-links">
                    <h3>Atendimento</h3>
                    <a href="mailto:contato@cosmoshop.com">
                        Fale conosco
                    </a>
                    <Link to="/login">Meus pedidos</Link>
                    <a href="#duvidas">Dúvidas frequentes</a>
                </div>

                <div className="footer-social">
                    <h3>Acompanhe a gente</h3>

                    <div className="social-links">
                        <a href="https://instagram.com"
                           target="_blank"
                           rel="noreferrer">
                            Instagram
                        </a>

                        <a href="https://facebook.com"
                           target="_blank"
                           rel="noreferrer">
                            Facebook
                        </a>
                    </div>
                </div>

                <div className="footer-links">
                    <h3>Institucional</h3>

                    <Link to="/admin/login">
                        Área administrativa
                    </Link>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} CosmoShop.
                    Todos os direitos reservados.
                </p>

                <p>
                    Feito com ✦ para os apaixonados pelo universo.
                </p>
            </div>

        </footer>
    );
}

export default Footer;