
import ProductCard from './ProductCard';
import useProdutos from '../hooks/useProdutos';
import '../styles/Produtos.css';

export default function Produtos() {
    const { produtos, loading, erro } = useProdutos();

    if (loading) {
        return <p>Carregando produtos...</p>;
    }

    if (erro) {
        return <p>Erro ao carregar produtos: {erro}</p>;
    }

    return (
        <section className="produtos-section">
            <div className="produtos-header">
                <h2>Nossos produtos</h2>
                <p>
                    Encontre algo especial para sua próxima
                    aventura espacial.
                </p>
            </div>

            <div className="produtos-container">
                {produtos.length > 0 ? (
                    produtos.map((produto) => (
                        <ProductCard
                            key={produto.id}
                            produto={produto}
                        />
                    ))
                ) : (
                    <p>Nenhum produto encontrado.</p>
                )}
            </div>
        </section>
    );
}
