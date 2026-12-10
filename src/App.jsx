import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProdutosPage from './pages/ProdutosPage';
import OfertasPage from './pages/OfertasPage';
import MinhaContaPage from './pages/MinhaContaPage';
import ProdutoDetalhesPage from "./pages/ProdutoDetalhesPage"
import CadastroClientePage from "./pages/CadastroClientePage";
import LoginPage from "./pages/LoginPage";
import LoginAdminPage from "./pages/LoginAdminPage";
import AdminPage from "./pages/AdminPage";
import CarrinhoPage from "./pages/CarrinhoPage";
import CarrinhoProvider from "./components/CarrinhoProvider";
import MeusPedidosPage from "./pages/MeusPedidosPage";

import './App.css';
    
function App() {
    return (
         <CarrinhoProvider>
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/produtos" element={<ProdutosPage />} />
                <Route path="/ofertas" element={<OfertasPage />} />
                <Route path="/conta" element={<MinhaContaPage />} />
                <Route path='/produtos/:id' element={<ProdutoDetalhesPage />} />
                <Route path="/cadastro" element={<CadastroClientePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/admin/login" element={<LoginAdminPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/carrinho" element={<CarrinhoPage />} />
                <Route path="/meus-pedidos" element={<MeusPedidosPage />} />
            </Routes>
            <Footer />
        </BrowserRouter>
        </CarrinhoProvider>
    );
}

export default App;
