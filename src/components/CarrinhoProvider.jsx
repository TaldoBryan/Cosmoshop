import { useEffect, useState } from "react";
import { CarrinhoContext } from "../hooks/useCarrinho";

const CHAVE = "carrinho";

function carregar() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE));
        return Array.isArray(salvo) ? salvo : [];
    } catch {
        return [];
    }
}

export default function CarrinhoProvider({ children }) {
    const [itens, setItens] = useState(carregar);

    useEffect(() => {
        localStorage.setItem(CHAVE, JSON.stringify(itens));
    }, [itens]);

    function limparCarrinho() {
    setItens([]);
}
    function adicionar(produto) {
        setItens((atuais) => {
            const existe = atuais.some((item) => item.id === produto.id);

            if (existe) {
                return atuais.map((item) =>
                    item.id === produto.id
                        ? { ...item, quantidade: item.quantidade + 1 }
                        : item
                );
            }

            return [...atuais, { ...produto, quantidade: 1 }];
        });
    }

    function alterarQuantidade(id, quantidade) {
        if (quantidade < 1) return;

        setItens((atuais) =>
            atuais.map((item) =>
                item.id === id ? { ...item, quantidade } : item
            )
        );
    }

    function remover(id) {
        setItens((atuais) => atuais.filter((item) => item.id !== id));
    }

    const totalItens = itens.reduce((soma, i) => soma + i.quantidade, 0);
    const total = itens.reduce((soma, i) => soma + Number(i.preco) * i.quantidade, 0);

    return (
        <CarrinhoContext.Provider
            value={{ itens, adicionar, alterarQuantidade, remover, totalItens, total, limparCarrinho }}
        >
            {children}
        </CarrinhoContext.Provider>
    );
}