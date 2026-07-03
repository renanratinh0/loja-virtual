import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

export default function Header() {
    const {
        carrinho,
        carrinhoAberto,
        setCarrinhoAberto,
        removerDoCarrinho,
        alterarQuantidade,
        limparCarrinho,
        totalItensCarrinho,
        valorTotalCarrinho
    } = useCart();

    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (e) e.preventDefault();
        const term = searchTerm.trim();
        if (term) {
            navigate(`/produtos?q=${encodeURIComponent(term)}`);
        } else {
            navigate('/produtos');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch(e);
        }
    };

    const finalizarCompra = () => {
        if (carrinho.length === 0) return;

        alert(`Compra no valor de ${formatarMoeda(valorTotalCarrinho)} finalizada com sucesso! Obrigado por comprar na TecnoShop.`);

        limparCarrinho();
        setCarrinhoAberto(false);
    };

    return (
        <>
            {/* ===== OVERLAY E PAINEL LATERAL DO CARRINHO ===== */}
            {carrinhoAberto && (
                <div className="fixed inset-0 z-[60] flex justify-end">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setCarrinhoAberto(false)}></div>

                    <div className="relative w-full max-w-md bg-gray-800 h-full shadow-2xl flex flex-col border-l border-gray-700 animate-slide-in">
                        <div className="flex justify-between items-center p-6 border-b border-gray-700">
                            <h2 className="text-2xl font-black text-white">Seu Carrinho</h2>
                            <button onClick={() => setCarrinhoAberto(false)} className="text-gray-400 hover:text-white">
                                <i className="fas fa-times text-2xl"></i>
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {carrinho.length === 0 ? (
                                <p className="text-center text-gray-500 mt-10">Seu carrinho está vazio.</p>
                            ) : (
                                carrinho.map(item => (
                                    <div key={item.id} className="flex gap-4 items-center bg-gray-700/30 p-3 rounded-lg border border-gray-600/50">
                                        <img src={item.imagens?.[0] || item.imagem} alt={item.nome} className="w-16 h-16 object-cover rounded bg-white/5" />
                                        <div className="flex-1 text-white">
                                            <h4 className="font-bold text-sm text-gray-200 line-clamp-1">{item.nome}</h4>
                                            <p className="text-lime-400 font-black">{formatarMoeda(item.preco)}</p>

                                            <div className="flex items-center mt-2 space-x-3">
                                                <button onClick={() => alterarQuantidade(item.id, -1)} className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center hover:bg-gray-500 text-white">-</button>
                                                <span className="text-sm font-bold text-white">{item.quantidade}</span>
                                                <button onClick={() => alterarQuantidade(item.id, 1)} className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center hover:bg-gray-500 text-white">+</button>
                                            </div>
                                        </div>
                                        <button onClick={() => removerDoCarrinho(item.id)} className="text-red-400 hover:text-red-300 p-2">
                                            <i className="fas fa-trash"></i>
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="p-6 border-t border-gray-700 bg-gray-800">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-gray-400">Total:</span>
                                <span className="text-2xl font-black text-white">{formatarMoeda(valorTotalCarrinho)}</span>
                            </div>
                            <button
                                onClick={finalizarCompra}
                                disabled={carrinho.length === 0}
                                className="w-full bg-lime-500 hover:bg-lime-400 text-gray-900 font-black py-4 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                                Finalizar Compra
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Header fixo */}
            <header className="bg-gray-800/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-700">
                <nav className="container mx-auto px-4 lg:px-6 py-3 flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
                        Tecno<span className="text-lime-400">Shop</span>
                    </Link>

                    <div className="hidden lg:flex items-center space-x-6 text-sm font-semibold text-gray-300 mx-6">
                        <Link to="/" className="hover:text-lime-400 transition-colors">Início</Link>
                        <Link to="/produtos" className="hover:text-lime-400 transition-colors">Produtos</Link>
                        <Link to="/sobre" className="hover:text-lime-400 transition-colors">Sobre</Link>
                        <Link to="/contato" className="hover:text-lime-400 transition-colors">Contato</Link>
                    </div>

                    <div className="hidden lg:flex flex-1 max-w-lg mx-6">
                        <div className="relative w-full">
                            <input
                                type="search"
                                placeholder="Pesquise seu produto..."
                                className="w-full bg-gray-700 border-gray-600 rounded-lg py-2.5 px-4 text-gray-200 focus:ring-2 focus:ring-lime-400 focus:outline-none"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={handleKeyDown}
                            />
                            <button
                                onClick={handleSearch}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-md hover:bg-gray-600"
                            >
                                <i className="fa fa-search text-gray-400"></i>
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button onClick={() => setCarrinhoAberto(true)} className="group p-2 rounded-lg hover:bg-gray-700 relative">
                            <i className="fa fa-shopping-cart text-xl text-gray-300 group-hover:text-lime-400 transition-colors duration-200"></i>
                            {totalItensCarrinho > 0 && (
                                <span className="absolute -top-1 -right-1 bg-lime-500 text-gray-900 text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {totalItensCarrinho}
                                </span>
                            )}
                        </button>
                    </div>
                </nav>
            </header>
        </>
    );
}
