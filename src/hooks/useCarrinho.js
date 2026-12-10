import { createContext, useContext } from "react";

export const CarrinhoContext = createContext(null);

export default function useCarrinho() {
    return useContext(CarrinhoContext);
}