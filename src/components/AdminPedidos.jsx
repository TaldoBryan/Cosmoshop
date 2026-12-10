import { useEffect, useState } from "react";
import apiPedidos from "../services/apiPedidos";

const moeda = (valor) =>
    Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

const statusDisponiveis = [
    "Pendente",
    "Em processamento",
    "Enviado",
    "Entregue",
    "Cancelado"
];

export default function AdminPedidos() {
    const [pedidos, setPedidos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    async function buscarPedidos() {
        try {
            setCarregando(true);
            setErro("");

            const response = await apiPedidos.get("/pedido");

            setPedidos(response.data);
        } catch (erro) {
            console.error("Erro ao buscar pedidos:", erro);
            setErro("Não foi possível carregar os pedidos.");
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        buscarPedidos();
    }, []);

    async function alterarStatus(id, novoStatus) {
        try {
            await apiPedidos.put(`/pedido/${id}`, {
                status: novoStatus
            });

            setPedidos((atuais) =>
                atuais.map((pedido) =>
                    pedido.id === id
                        ? { ...pedido, status: novoStatus }
                        : pedido
                )
            );
        } catch (erro) {
            console.error("Erro ao atualizar pedido:", erro);
            alert("Não foi possível atualizar o status.");
        }
    }

    if (carregando) {
        return (
            <div className="admin-card">
                <p>Carregando pedidos...</p>
            </div>
        );
    }

    if (erro) {
        return (
            <div className="admin-card">
                <p>{erro}</p>
                <button onClick={buscarPedidos}>Tentar novamente</button>
            </div>
        );
    }

    return (
        <div className="admin-pedidos">
            <div className="admin-card">
                <h2>Gerenciar Pedidos</h2>
                <p>Total de pedidos: {pedidos.length}</p>

                <button onClick={buscarPedidos}>
                    Atualizar lista
                </button>
            </div>

            {pedidos.length === 0 ? (
                <div className="admin-card">
                    <p>Nenhum pedido encontrado.</p>
                </div>
            ) : (
                pedidos.map((pedido) => (
                    <article className="admin-card" key={pedido.id}>
                        <h3>Pedido #{pedido.id}</h3>

                        <p>
                            <strong>Cliente:</strong> {pedido.nome_cliente}
                        </p>

                        <p>
                            <strong>E-mail:</strong> {pedido.email_cliente}
                        </p>

                        <p>
                            <strong>Data:</strong>{" "}
                            {new Date(pedido.data).toLocaleString("pt-BR")}
                        </p>

                        <h4>Produtos</h4>

                        {pedido.itens?.map((item) => (
                            <div key={item.id}>
                                <p>
                                    {item.nome} — {item.quantidade}x
                                    {" — "}
                                    {moeda(item.preco)}
                                </p>
                            </div>
                        ))}

                        <p>
                            <strong>Total:</strong> {moeda(pedido.total)}
                        </p>

                        <div>
                            <label htmlFor={`status-${pedido.id}`}>
                                Status do pedido:
                            </label>

                            <select
                                id={`status-${pedido.id}`}
                                value={pedido.status || "Pendente"}
                                onChange={(e) =>
                                    alterarStatus(pedido.id, e.target.value)
                                }
                            >
                                {statusDisponiveis.map((status) => (
                                    <option key={status} value={status}>
                                        {status}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </article>
                ))
            )}
        </div>
    );
}
