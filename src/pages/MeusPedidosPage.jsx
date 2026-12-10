import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiPedidos from "../services/apiPedidos";
import "../styles/MeusPedidos.css";

const moeda = (valor) =>
    Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

export default function MeusPedidosPage() {
    const [cliente] = useState(() => {
        try {
            return JSON.parse(sessionStorage.getItem("clienteLogado"));
        } catch {
            return null;
        }
    });

    const [pedidos, setPedidos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function buscarPedidos() {
            if (!cliente?.id) {
                setCarregando(false);
                return;
            }

            try {
                const response = await apiPedidos.get("/pedido");

                const meusPedidos = response.data.filter(
                    (pedido) =>
                        String(pedido.id_cliente) === String(cliente.id)
                );

                setPedidos(meusPedidos);
            } catch (erro) {
                console.error("Erro ao buscar pedidos:", erro);
                setErro("Não foi possível carregar seus pedidos.");
            } finally {
                setCarregando(false);
            }
        }

        buscarPedidos();
    }, [cliente]);

    if (!cliente) {
        return (
            <main className="meus-pedidos">
                <h1>Você não está conectado!</h1>
                <p>Entre na sua conta para visualizar seus pedidos.</p>
                <Link to="/login">Fazer login</Link>
            </main>
        );
    }

    return (
        <main className="meus-pedidos">
            <header className="pedidos-header">
                <h1>Meus Pedidos</h1>
                <p>Acompanhe suas compras na CosmoShop.</p>
            </header>

            {carregando && <p>Carregando seus pedidos...</p>}

            {erro && <p>{erro}</p>}

            {!carregando && !erro && pedidos.length === 0 && (
                <section className="pedido-vazio">
                    <h2>Nenhum pedido encontrado</h2>
                    <p>Você ainda não realizou nenhuma compra.</p>
                    <Link to="/produtos">Explorar produtos</Link>
                </section>
            )}

            {!carregando && pedidos.map((pedido) => (
                <article className="pedido-card" key={pedido.id}>
                    <div className="pedido-topo">
                        <div>
                            <h2>Pedido #{pedido.id}</h2>
                            <span>
                                {new Date(pedido.data).toLocaleDateString("pt-BR")}
                            </span>
                        </div>

                        <span className="pedido-status">
                            {pedido.status || "Pendente"}
                        </span>
                    </div>

                    <div className="pedido-produtos">
                        <h3>Produtos</h3>

                        {pedido.itens?.map((item, index) => (
                            <div
                                className="pedido-produto"
                                key={`${item.id}-${index}`}
                            >
                                <div>
                                    <strong>{item.nome}</strong>
                                    <p>Quantidade: {item.quantidade}</p>
                                </div>

                                <span>
                                    {moeda(item.preco * item.quantidade)}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="pedido-total">
                        <strong>Total do pedido:</strong>
                        <strong>{moeda(pedido.total)}</strong>
                    </div>
                </article>
            ))}

            <div className="pedidos-acoes">
                <Link to="/conta">Voltar à minha conta</Link>
                <Link to="/produtos">Continuar comprando</Link>
            </div>
        </main>
    );
}
