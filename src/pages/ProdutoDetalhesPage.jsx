import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../services/api';
import '../styles/ProdutoDetalhes.css';
import useCarrinho from '../hooks/useCarrinho';

export default function ProdutoDetalhes() {
    const { id } = useParams();

    const [produto, setProduto] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState(null);
    const { adicionar } = useCarrinho();


    useEffect(() => {
        async function buscarProduto() {
            try {
                const response = await api.get(`/produto/${id}`);
                setProduto(response.data);
            } catch (error) {
                setErro('Não foi possível encontrar esse produto.');
            } finally {
                setLoading(false);
            }
        }

        buscarProduto();
    }, [id]);

    if (loading) {
        return <p>Carregando produto...</p>;
    }

    if (erro) {
        return <p>{erro}</p>;
    }

    return (
        <main className="produto-detalhes">
            <img
                src={produto.imagem}
                alt={produto.nome}
            />

            <div className="produto-detalhes-info">
                <span>{produto.categoria}</span>

                <h1>{produto.nome}</h1>

                <p>{produto.descricao}</p>

                <strong>
                    {Number(produto.preco).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                    })}
                </strong>

                <button onClick={() => adicionar(produto)}>
                Adicionar ao carrinho
                </button>
            </div>
        </main>
    );
}
