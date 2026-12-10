import axios from "axios";

const apiPedidos = axios.create({
    baseURL: "https://6b19e8089db001fe3a88c109.mockapi.io/CosmoShop2"
});

export default apiPedidos;
