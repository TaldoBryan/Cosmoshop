import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useCarrinho from "../hooks/useCarrinho";
import apiPedidos from "../services/apiPedidos";
import "../styles/Carrinho.css";

const moeda = (valor) =>
    Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

export default function CarrinhoPage() {
    const {
        itens,
        alterarQuantidade,
        remover,
        total,
        limparCarrinho
    } = useCarrinho();

    const navigate = useNavigate();

    const [carregando, setCarregando] = useState(false);
    const [mensagem, setMensagem] = useState("");

    async function finalizarCompra() {
        const clienteSalvo = sessionStorage.getItem("clienteLogado");

        if (!clienteSalvo) {
            navigate("/login");
            return;
        }

        try {
            setCarregando(true);
            setMensagem("");

            const cliente = JSON.parse(clienteSalvo);

            const pedido = {
                id_cliente: cliente.id,
                nome_cliente: cliente.nome,
                email_cliente: cliente.email,
                itens: itens.map((item) => ({
                    id: item.id,
                    nome: item.nome,
                    preco: Number(item.preco),
                    quantidade: item.quantidade,
                    imagem: item.imagem
                })),
                total: Number(total),
                status: "Pendente",
                data: new Date().toISOString()
            };

            await apiPedidos.post("/pedido", pedido);

            limparCarrinho();

            setMensagem("Pedido realizado com sucesso!");

            navigate("/conta");

        } catch (erro) {
            console.error("Erro ao finalizar pedido:", erro);
            setMensagem("Não foi possível finalizar sua compra. Tente novamente.");
        } finally {
            setCarregando(false);
        }
    }

    if (itens.length === 0) {
        return (
            <main className="carrinho">
                <h1>Seu carrinho está vazio</h1>
                <Link to="/produtos">Ver produtos</Link>
                {mensagem && <p>{mensagem}</p>}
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
                            disabled={item.quantidade === 1 || carregando}
                            aria-label={`Diminuir ${item.nome}`}
                        >
                            −
                        </button>

                        <span>{item.quantidade}</span>

                        <button
                            onClick={() => alterarQuantidade(item.id, item.quantidade + 1)}
                            disabled={carregando}
                            aria-label={`Aumentar ${item.nome}`}
                        >
                            +
                        </button>
                    </div>

                    <button
                        onClick={() => remover(item.id)}
                        disabled={carregando}
                    >
                        Remover
                    </button>
                </article>
            ))}

            <p className="carrinho-total">Total: {moeda(total)}</p>

            {mensagem && <p>{mensagem}</p>}

            <button
                onClick={finalizarCompra}
                disabled={carregando}
            >
                {carregando ? "Finalizando..." : "Finalizar compra"}
            </button>
        </main>
    );
}
