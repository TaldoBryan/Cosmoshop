import '../styles/Banner.css';

function Banner() {
    return (
        <section className="banner">
            <div className="banner-content">
                <span className="banner-tag">
                    ✦ SUA JORNADA COMEÇA AQUI
                </span>

                <h2>
                    Explore o universo
                    <span> sem sair de casa.</span>
                </h2>

                <p>
                    Descubra produtos incríveis inspirados no espaço,
                    na ciência e nos mistérios do universo.
                </p>

                <a href="/produtos" className="banner-button">
                    Explorar produtos
                </a>
            </div>
        </section>
    );
}

export default Banner;
