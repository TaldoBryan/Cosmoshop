
import { useState, useEffect } from 'react';
import '../styles/Banner.css';

const slides = [
    {
        tag: '✦ BEM-VINDO À COSMOSHOP',
        titulo: 'Explore o universo',
        destaque: ' sem sair de casa.',
        descricao: 'Descubra produtos incríveis inspirados no espaço, na ciência e nos mistérios do universo.',
        botao: 'Explorar produtos',
        tema: 'espaco'
    },
    {
        tag: '☄ OFERTAS ESPECIAIS',
        titulo: 'Seu universo',
        destaque: ' merece novidades.',
        descricao: 'Confira nossa seleção de camisetas e canecas com temática espacial.',
        botao: 'Ver ofertas',
        tema: 'ofertas'
    },
    {
        tag: '✦ EXPLORE NOVOS MUNDOS',
        titulo: 'O espaço mais perto',
        destaque: ' da sua casa.',
        descricao: 'Projetores, modelos do sistema solar e produtos para apaixonados pelo cosmos.',
        botao: 'Descobrir produtos',
        tema: 'galaxia'
    }
];

function Banner() {
    const [slideAtual, setSlideAtual] = useState(0);

    useEffect(() => {
        const intervalo = setInterval(() => {
            setSlideAtual(atual => (atual + 1) % slides.length);
        }, 5000);

        return () => clearInterval(intervalo);
    }, []);

    const slide = slides[slideAtual];

    return (
        <section className={`banner ${slide.tema}`}>
            <div className="banner-content" key={slideAtual}>
                <span className="banner-tag">
                    {slide.tag}
                </span>

                <h2>
                    {slide.titulo}
                    <span>{slide.destaque}</span>
                </h2>

                <p>{slide.descricao}</p>

                <a href="/produtos" className="banner-button">
                    {slide.botao}
                </a>
            </div>

            <div className="banner-indicators">
                {slides.map((item, index) => (
                    <button
                        key={index}
                        className={slideAtual === index ? 'ativo' : ''}
                        onClick={() => setSlideAtual(index)}
                        aria-label={`Ir para o banner ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}

export default Banner;
