import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { useCart } from './contexts/CartContext';

function ProductPage() {
    const { id } = useParams();
    const [produto, setProduto] = useState(null);
    const [quantidade, setQuantidade] = useState(1);
    const [imagemAtual, setImagemAtual] = useState(0);

    useEffect(() => {
        fetch(`http://localhost:3000/produtos/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduto(data);
                setImagemAtual(0);
            });
    }, [id]);

    const prevImage = () => {
        if (produto?.imagens?.length > 0) {
            setImagemAtual(prev => (prev === 0 ? produto.imagens.length - 1 : prev - 1));
        }
    };

    const nextImage = () => {
        if (produto?.imagens?.length > 0) {
            setImagemAtual(prev => (prev === produto.imagens.length - 1 ? 0 : prev + 1));
        }
    };

    const updateQuantity = (change) => {
        setQuantidade(prev => Math.max(1, prev + change));
    };

    const { adicionarAoCarrinho } = useCart();

    if (!produto) return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
            <p className="text-xl">Carregando detalhes...</p>
        </div>
    );

    return (
        <div className="antialiased bg-gray-900 text-white min-h-screen relative">
            <Header />

            {/* ===== MAIN ===== */}
            <main className="container mx-auto px-4 lg:px-6 py-8 md:py-12">
                <nav className="text-sm text-gray-400 mb-6 fade-in" aria-label="Breadcrumb">
                    <ol className="list-none p-0 inline-flex space-x-2">
                        <li className="flex items-center">
                            <Link to="/" className="hover:text-lime-400">Início</Link>
                        </li>
                        <li className="flex items-center">
                            <i className="fas fa-chevron-right mx-2"></i>
                            <span className="hover:text-lime-400 cursor-pointer">{produto.categoria}</span>
                        </li>
                        <li className="flex items-center">
                            <i className="fas fa-chevron-right mx-2"></i>
                            <span className="text-gray-50" aria-current="page">{produto.nome}</span>
                        </li>
                    </ol>
                </nav>

                <section className="flex flex-col lg:flex-row gap-8 lg:gap-12 fade-in">
                    {/* GALERIA / IMAGEM PRINCIPAL */}
                    <div className="flex-1 flex gap-4 min-w-0">
                        {/* COLUNA DE MINIATURAS (Estrutura pronta para depois) */}
                        <div className="relative flex-shrink-0 w-20 flex flex-col items-center gap-2 mt-8">
                            <div className="w-full space-y-2">
                                {produto.imagens?.map((img, idx) => (
                                    <img
                                        key={idx}
                                        src={img}
                                        alt={`Thumb ${idx}`}
                                        onClick={() => setImagemAtual(idx)}
                                        className={`w-full aspect-square object-cover rounded-md border-2 cursor-pointer transition-colors ${imagemAtual === idx ? 'border-lime-400' : 'border-transparent hover:border-gray-500'}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* IMAGEM PRINCIPAL */}
                        <div className="flex-grow relative bg-[whitesmoke] rounded-xl p-4 border border-gray-700 flex items-center justify-center aspect-square min-w-0 max-w-full max-h-[800px]">
                            <img
                                src={produto.imagens?.[imagemAtual]}
                                alt={produto.nome}
                                className="w-full h-full object-contain rounded-lg transition-opacity duration-300"
                            />
                            <button onClick={prevImage} className="gallery-nav-btn main-image-nav left-4 top-1/2 -translate-y-1/2"><i className="fas fa-chevron-left"></i></button>
                            <button onClick={nextImage} className="gallery-nav-btn main-image-nav right-4 top-1/2 -translate-y-1/2"><i className="fas fa-chevron-right"></i></button>
                        </div>
                    </div>

                    {/* DETALHES DO PRODUTO */}
                    <div className="flex-shrink-0 lg:w-[480px] flex flex-col overflow-hidden">
                        <div className="flex flex-col space-y-5">
                            <div>
                                <span className="inline-block bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                                    {produto.categoria}
                                </span>
                                <h1 className="text-3xl lg:text-4xl font-black text-white">{produto.nome}</h1>
                            </div>
                            <div className="flex items-center text-sm text-gray-400 space-x-4">
                                <span>SKU: {produto.id}</span>
                                <span className="flex items-center">
                                    {produto.estoque > 0 ? (
                                        <><i className="fas fa-check-circle text-lime-400 mr-1"></i> Em estoque ({produto.estoque})</>
                                    ) : (
                                        <><i className="fas fa-times-circle text-red-500 mr-1"></i> Esgotado</>
                                    )}
                                </span>
                            </div>
                            <div className="text-4xl lg:text-5xl font-bold text-lime-400">
                                R$ {produto.preco.toFixed(2).replace('.', ',')}
                            </div>
                            <div className="text-sm text-yellow-400 bg-yellow-900/30 p-3 mt-3 rounded-lg border border-yellow-600/50">
                                <i className="fas fa-exclamation-triangle mr-2"></i>
                                <strong>Atenção:</strong> Este é um valor de referência. O preço final e a disponibilidade do estoque serão confirmados via WhatsApp.
                            </div>
                        </div>

                        <div className="mt-auto pt-6 space-y-5 border-t border-gray-800">
                            <div className="space-y-4">
                                <div className="flex items-center space-x-4">
                                    <label className="font-semibold text-white">Quantidade:</label>
                                    <div className="flex items-center border border-gray-600 rounded-lg">
                                        <button
                                            onClick={() => updateQuantity(-1)}
                                            className="px-3 py-2 text-lg text-gray-300 hover:bg-gray-700 rounded-l-md"
                                        >-</button>
                                        <input
                                            type="text"
                                            value={quantidade}
                                            className="w-12 text-center bg-gray-800 border-x border-gray-600 text-white font-bold focus:outline-none"
                                            readOnly
                                        />
                                        <button
                                            onClick={() => updateQuantity(1)}
                                            className="px-3 py-2 text-lg text-gray-300 hover:bg-gray-700 rounded-r-md"
                                        >+</button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 gap-4">
                                    <button 
                                        onClick={() => adicionarAoCarrinho(produto, quantidade)}
                                        className="bg-lime-500 hover:bg-lime-600 text-gray-900 font-bold py-4 px-8 rounded-lg text-lg w-full transition-colors flex justify-center items-center">
                                        <i className="fas fa-cart-plus mr-2"></i> Adicionar ao Carrinho
                                    </button>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4 pt-4 text-center text-sm text-gray-300">
                                <div className="flex items-center justify-center gap-2"><i className="fas fa-shield-alt text-lime-400"></i><span>Compra Segura</span></div>
                                <div className="flex items-center justify-center gap-2"><i className="fas fa-award text-lime-400"></i><span>1 Ano Garantia</span></div>
                                <div className="flex items-center justify-center gap-2"><i className="fas fa-shipping-fast text-lime-400"></i><span>Envio Rápido</span></div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mt-16">
                    <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-800">
                        <h2 className="text-2xl font-bold text-white mb-4">Descrição do Produto</h2>
                        <div className="prose prose-invert max-w-none text-gray-300 space-y-4">
                            {produto.descricao}
                        </div>
                    </div>
                </section>

                {/* [NOVO] ESTRUTURA DA NOTIFICAÇÃO COM BACKGROUND */}
                <div id="notification" className="fixed bottom-4 right-4 bg-gray-800 border border-gray-700 p-4 rounded-xl shadow-2xl flex items-center gap-4 transition-all opacity-0 translate-y-10 pointer-events-none">
                    <div id="notification-image-bg" className="w-16 h-16 rounded-md flex-shrink-0 bg-contain bg-center bg-no-repeat bg-white"></div>
                    <div className="flex-1">
                        <p className="font-bold text-white" id="notification-title">Adicionado ao carrinho!</p>
                        <p className="text-sm text-gray-400" id="notification-message">O produto foi salvo.</p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default ProductPage;