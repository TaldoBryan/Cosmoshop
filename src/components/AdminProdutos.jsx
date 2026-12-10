import { useState, useEffect } from "react";
import api from "../services/api";

export default function AdminProdutos() {
    const [produtos, setProdutos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [editando, setEditando] = useState(null);

    const [formulario, setFormulario] = useState({
        nome: "",
        categoria: "",
        descricao: "",
        preco: "",
        imagem: ""
    });

    async function buscarProdutos() {
        try {
            setErro("");
            const response = await api.get("/produto");
            setProdutos(response.data);
        } catch {
            setErro("Não foi possível carregar os produtos.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        buscarProdutos();
    }, []);

    function atualizarCampo(e) {
        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    }

    function limparFormulario() {
        setFormulario({
            nome: "",
            categoria: "",
            descricao: "",
            preco: "",
            imagem: ""
        });

        setEditando(null);
    }

    async function salvarProduto(e) {
        e.preventDefault();

        setErro("");
        setMensagem("");

        const dadosProduto = {
            ...formulario,
            preco: Number(formulario.preco)
        };

        try {
            if (editando) {
                await api.put(
                    `/produto/${editando}`,
                    dadosProduto
                );

                setMensagem("Produto atualizado com sucesso!");
            } else {
                await api.post("/produto", dadosProduto);

                setMensagem("Produto cadastrado com sucesso!");
            }

            limparFormulario();
            await buscarProdutos();

        } catch {
            setErro("Não foi possível salvar o produto.");
        }
    }

    function prepararEdicao(produto) {
        setEditando(produto.id);

        setFormulario({
            nome: produto.nome || "",
            categoria: produto.categoria || "",
            descricao: produto.descricao || "",
            preco: produto.preco ?? "",
            imagem: produto.imagem || ""
        });

        setMensagem("");
        setErro("");
    }

    async function excluirProduto(id) {
        const confirmar = window.confirm(
            "Tem certeza que deseja excluir este produto?"
        );

        if (!confirmar) return;

        try {
            setErro("");
            setMensagem("");

            await api.delete(`/produto/${id}`);

            setMensagem("Produto excluído com sucesso!");
            await buscarProdutos();

            if (editando === id) {
                limparFormulario();
            }

        } catch {
            setErro("Não foi possível excluir o produto.");
        }
    }

    return (
        <div className="admin-produtos">

            <div className="admin-produtos-titulo">
                <div>
                    <h2>Gerenciar Produtos</h2>
                    <p>Cadastre e organize os produtos da loja.</p>
                </div>
            </div>

            <form
                className="admin-produto-form"
                onSubmit={salvarProduto}
            >
                <h3>
                    {editando ? "Editar produto" : "Cadastrar produto"}
                </h3>

                <div className="admin-form-grid">

                    <div className="admin-form-campo">
                        <label>Nome do produto</label>
                        <input
                            type="text"
                            name="nome"
                            value={formulario.nome}
                            onChange={atualizarCampo}
                            placeholder="Ex: Camiseta NASA"
                            required
                        />
                    </div>

                    <div className="admin-form-campo">
                        <label>Categoria</label>
                        <input
                            type="text"
                            name="categoria"
                            value={formulario.categoria}
                            onChange={atualizarCampo}
                            placeholder="Ex: Vestuário"
                            required
                        />
                    </div>

                    <div className="admin-form-campo">
                        <label>Preço (R$)</label>
                        <input
                            type="number"
                            name="preco"
                            value={formulario.preco}
                            onChange={atualizarCampo}
                            placeholder="99.90"
                            min="0.01"
                            step="0.01"
                            required
                        />
                    </div>

                    <div className="admin-form-campo">
                        <label>URL da imagem</label>
                        <input
                            type="url"
                            name="imagem"
                            value={formulario.imagem}
                            onChange={atualizarCampo}
                            placeholder="https://..."
                            required
                        />
                    </div>

                    <div className="admin-form-campo admin-form-descricao">
                        <label>Descrição</label>
                        <textarea
                            name="descricao"
                            value={formulario.descricao}
                            onChange={atualizarCampo}
                            placeholder="Descreva o produto..."
                            required
                        />
                    </div>

                </div>

                <div className="admin-form-acoes">
                    <button type="submit">
                        {editando ? "Salvar alterações" : "Cadastrar produto"}
                    </button>

                    {editando && (
                        <button
                            type="button"
                            className="admin-btn-cancelar"
                            onClick={limparFormulario}
                        >
                            Cancelar edição
                        </button>
                    )}
                </div>
            </form>

            {mensagem && (
                <p className="admin-mensagem-sucesso">{mensagem}</p>
            )}

            {erro && (
                <p className="admin-mensagem-erro">{erro}</p>
            )}

            <div className="admin-lista-produtos">
                <h3>Produtos cadastrados ({produtos.length})</h3>

                {loading ? (
                    <p>Carregando produtos...</p>
                ) : produtos.length === 0 ? (
                    <p>Nenhum produto cadastrado.</p>
                ) : (
                    <div className="admin-produtos-grid">
                        {produtos.map((produto) => (
                            <article
                                className="admin-produto-item"
                                key={produto.id}
                            >
                                <img
                                    src={produto.imagem}
                                    alt={produto.nome}
                                />

                                <div className="admin-produto-info">
                                    <span>{produto.categoria}</span>

                                    <h4>{produto.nome}</h4>

                                    <p>
                                        {Number(produto.preco).toLocaleString(
                                            "pt-BR",
                                            {
                                                style: "currency",
                                                currency: "BRL"
                                            }
                                        )}
                                    </p>

                                    <div className="admin-produto-acoes">
                                        <button
                                            type="button"
                                            onClick={() => prepararEdicao(produto)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            type="button"
                                            className="admin-btn-excluir"
                                            onClick={() => excluirProduto(produto.id)}
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}
