import { Link } from "react-router-dom";
import useCarrinho from "../hooks/useCarrinho";
import "../styles/Carrinho.css";

const moeda = (valor) =>
    Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function CarrinhoPage() {
    const { itens, alterarQuantidade, remover, total } = useCarrinho();

    if (itens.length === 0) {
        return (
            <main className="carrinho">
                <h1>Seu carrinho está vazio</h1>
                <Link to="/produtos">Ver produtos</Link>
            </main>
        );
    }

    return (
        <main className="carrinho">
            <h1>Seu carrinho</h1>

            {itens.map((item) => (
                <article key={item.id} className="carrinho-item">
                    <img src={item.imagem} alt={item.nome} />

                    <div>
                        <h2>{item.nome}</h2>
                        <p>{moeda(item.preco)}</p>
                    </div>

                    <div className="carrinho-quantidade">
                        <button
                            onClick={() => alterarQuantidade(item.id, item.quantidade - 1)}
                            disabled={item.quantidade === 1}
                            aria-label={`Diminuir ${item.nome}`}
                        >
                            −
                        </button>
                        <span>{item.quantidade}</span>
                        <button
                            onClick={() => alterarQuantidade(item.id, item.quantidade + 1)}
                            aria-label={`Aumentar ${item.nome}`}
                        >
                            +
                        </button>
                    </div>

                    <button onClick={() => remover(item.id)}>Remover</button>
                </article>
            ))}

            <p className="carrinho-total">Total: {moeda(total)}</p>
        </main>
    );
}