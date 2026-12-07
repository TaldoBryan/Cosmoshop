import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Home from './pages/Home';
import ProdutosPage from './pages/ProdutosPage';
import OfertasPage from './pages/OfertasPage';
import MinhaContaPage from './pages/MinhaContaPage';
import ProdutoDetalhesPage from "./pages/ProdutoDetalhesPage"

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
            </Routes>
        </BrowserRouter>
    );
}

export default App;
