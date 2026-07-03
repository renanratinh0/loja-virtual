import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { useCart } from './contexts/CartContext';

const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

export default function ProdutosPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('q') || '';
    const { adicionarAoCarrinho } = useCart();

    const [produtos, setProdutos] = useState([]);
    const [loading, setLoading] = useState(true);

    // Filtros e Paginação
    const [filtroEstoque, setFiltroEstoque] = useState(false);
    const [filtroCategoria, setFiltroCategoria] = useState('');
    const [paginaAtual, setPaginaAtual] = useState(1);
    const produtosPorPagina = 12;

    useEffect(() => {
        setLoading(true);
        fetch('http://localhost:3000/produtos')
            .then(response => response.json())
            .then(data => {
                setProdutos(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Erro nos produtos:", error);
                setLoading(false);
            });
    }, []);

    // Quando mudar um filtro, volta para a página 1
    useEffect(() => {
        setPaginaAtual(1);
    }, [filtroEstoque, filtroCategoria, searchQuery]);

    // extrai as categorias
    const categoriasExistentes = [...new Set(produtos.map(p => p.categoria).filter(Boolean))].sort();

    const produtosFiltrados = produtos.filter(produto => {
        if (filtroEstoque && produto.estoque <= 0) return false;
        if (filtroCategoria && produto.categoria !== filtroCategoria) return false;
        if (searchQuery && !produto.nome.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    const totalPaginas = Math.ceil(produtosFiltrados.length / produtosPorPagina);
    const startIndex = (paginaAtual - 1) * produtosPorPagina;
    const produtosPaginados = produtosFiltrados.slice(startIndex, startIndex + produtosPorPagina);

    return (
        <div className="antialiased bg-gray-900 text-white flex flex-col min-h-screen relative">
            <Header />

            <main className="container mx-auto px-4 lg:px-6 py-12 flex-grow">
                <section id="products-section">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-8">Nossos Produtos</h2>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                        {/* Filtro por estoque */}
                        <label className="inline-flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                            <input
                                type="checkbox"
                                className="accent-lime-400 rounded-sm focus:ring-lime-400 w-4 h-4 cursor-pointer"
                                checked={filtroEstoque}
                                onChange={(e) => setFiltroEstoque(e.target.checked)}
                            />
                            <span>Exibir apenas disponíveis</span>
                        </label>

                        {/* Filtro por categoria */}
                        <select
                            className="bg-gray-800 border border-gray-700 text-gray-300 text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-lime-400 focus:border-lime-400 transition w-full sm:w-auto outline-none cursor-pointer"
                            value={filtroCategoria}
                            onChange={(e) => setFiltroCategoria(e.target.value)}
                        >
                            <option value="">Todas as Categorias</option>
                            {categoriasExistentes.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    {/* GRADE DE PRODUTOS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6 xl:gap-8">
                        {loading ? (
                            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center text-gray-400">
                                <i className="fas fa-spinner fa-spin fa-3x mb-4"></i>
                                <p className="text-lg">Carregando produtos...</p>
                            </div>
                        ) : produtosPaginados.length > 0 ? (
                            produtosPaginados.map(produto => (
                                <div
                                    key={produto.id}
                                    className="product-card-immersive group cursor-pointer"
                                    style={{ backgroundImage: `url(${produto.imagens?.[0]})` }}
                                    onClick={() => navigate(`/produto/${produto.id}`)}
                                >
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setFiltroCategoria(produto.categoria);
                                        }}
                                        className="absolute top-4 right-4 z-10 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md hover:bg-blue-700 transition-colors"
                                    >
                                        {produto.categoria}
                                    </button>

                                    <div className="card-content">
                                        <h4 className="font-bold text-lg mb-1 line-clamp-2 text-white">
                                            {produto.nome}
                                        </h4>
                                        <p className="text-xl font-black highlight-accent-text mb-2">
                                            {formatarMoeda(produto.preco)}
                                        </p>

                                        {produto.estoque <= 0 && (
                                            <div className="mb-2">
                                                <span className="bg-red-500 text-white font-bold py-1 px-3 rounded-full text-xs">
                                                    Esgotado
                                                </span>
                                            </div>
                                        )}

                                        <div className="description">
                                            <p className="text-sm text-gray-300 line-clamp-2">
                                                {produto.descricao}
                                            </p>
                                        </div>

                                        {/* TODO: melhorar o visual desse botao qd ta desabilitado */}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                adicionarAoCarrinho(produto);
                                            }}
                                            disabled={produto.estoque <= 0}
                                            className="buy-button highlight-accent font-bold py-2 px-4 rounded-lg text-md w-full text-center block mt-3 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {produto.estoque > 0 ? (
                                                <>Comprar Agora <i className="fas fa-shopping-cart ml-1"></i></>
                                            ) : (
                                                'Esgotado'
                                            )}
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full py-16 text-center text-gray-400">
                                <p className="text-lg">Nenhum produto encontrado para os filtros selecionados.</p>
                            </div>
                        )}
                    </div>

                    {/* CONTROLES DE PAGINAÇÃO */}
                    {!loading && totalPaginas > 1 && (
                        <div className="flex justify-center items-center flex-wrap gap-2 mt-12">
                            <button
                                onClick={() => setPaginaAtual(prev => Math.max(1, prev - 1))}
                                disabled={paginaAtual === 1}
                                className="w-10 h-10 rounded-lg bg-gray-800 border border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                            >
                                <i className="fas fa-chevron-left"></i>
                            </button>

                            {[...Array(totalPaginas)].map((_, i) => (
                                <button
                                    key={i + 1}
                                    onClick={() => setPaginaAtual(i + 1)}
                                    className={`w-10 h-10 rounded-lg border flex items-center justify-center font-bold transition-colors ${paginaAtual === i + 1
                                        ? 'bg-lime-500 border-lime-500 text-gray-900'
                                        : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-white'
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button
                                onClick={() => setPaginaAtual(prev => Math.min(totalPaginas, prev + 1))}
                                disabled={paginaAtual === totalPaginas}
                                className="w-10 h-10 rounded-lg bg-gray-800 border border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                            >
                                <i className="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    )}
                </section>
            </main>

            <Footer />
        </div>
    );
}
