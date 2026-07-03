import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // Importação essencial para rotas
import './index.css';
import App from './App.jsx';
import ProductPage from './ProductPage.jsx';
import ProdutosPage from './ProdutosPage.jsx';
import SobrePage from './SobrePage.jsx';
import ContatoPage from './ContatoPage.jsx';
import { CartProvider } from './contexts/CartContext.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <CartProvider>
            <BrowserRouter>
                <Routes>
                    {/* Define a rota para a tela inicial */}
                    <Route path="/" element={<App />} />
                    <Route path="/produto/:id" element={<ProductPage />} />
                    {/* Define a rota para a listagem completa de produtos */}
                    <Route path="/produtos" element={<ProdutosPage />} />
                    <Route path="/sobre" element={<SobrePage />} />
                    <Route path="/contato" element={<ContatoPage />} />
                </Routes>
            </BrowserRouter>
        </CartProvider>
    </StrictMode>,
);