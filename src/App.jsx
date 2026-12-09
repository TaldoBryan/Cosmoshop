import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Footer from './components/Footer';
import ProdutosPage from './pages/ProdutosPage';
import OfertasPage from './pages/OfertasPage';
import MinhaContaPage from './pages/MinhaContaPage';
import ProdutoDetalhesPage from "./pages/ProdutoDetalhesPage"
import CadastroClientePage from "./pages/CadastroClientePage";
import LoginPage from "./pages/LoginPage";
import AdminLoginPage from "./pages/AdminLoginPage";

import './App.css';

function App() {
    return (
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
                <Route path="/admin/login" element={<AdminLoginPage />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
