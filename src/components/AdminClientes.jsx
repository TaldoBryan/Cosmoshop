import { useState, useEffect } from "react";
import api from "../services/api";

export default function AdminClientes() {
    const [clientes, setClientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function buscarClientes() {
            try {
                const response = await api.get("/cliente");
                setClientes(response.data);
            } catch {
                setErro("Não foi possível carregar os clientes.");
            } finally {
                setLoading(false);
            }
        }

        buscarClientes();
    }, []);

    return (
        <div className="admin-clientes">

            <div className="admin-clientes-titulo">
                <h2>Gerenciar Clientes</h2>
                <p>Consulte os clientes cadastrados no CosmoShop.</p>
            </div>

            <div className="admin-clientes-resumo">
                <span>Total de clientes cadastrados</span>
                <strong>{clientes.length}</strong>
            </div>

            {loading ? (
                <p>Carregando clientes...</p>
            ) : erro ? (
                <p className="admin-mensagem-erro">{erro}</p>
            ) : clientes.length === 0 ? (
                <p>Nenhum cliente cadastrado.</p>
            ) : (
                <div className="admin-clientes-tabela">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>E-mail</th>
                                <th>Telefone</th>
                                <th>Cidade</th>
                            </tr>
                        </thead>

                        <tbody>
                            {clientes.map((cliente) => (
                                <tr key={cliente.id}>
                                    <td>{cliente.nome}</td>
                                    <td>{cliente.email}</td>
                                    <td>{cliente.telefone}</td>
                                    <td>
                                        {cliente.cidade}
                                        {cliente.uf && ` - ${cliente.uf}`}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

        </div>
    );
}
