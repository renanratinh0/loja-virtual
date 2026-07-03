import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { useCart } from './contexts/CartContext';

const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};
function App() {
    const navigate = useNavigate();
    const [produtos, setProdutos] = useState([]);
    const [loading, setLoading] = useState(true);

    const { adicionarAoCarrinho } = useCart();

    // pega os produtos da api
    // TODO: ver pq as vezes demora pra carregar
    useEffect(() => {
        fetch('http://localhost:3000/produtos')
            .then(response => response.json())
            .then(data => {
                setProdutos(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Erro ao buscar a API:", error);
                setLoading(false);
            });
    }, []);

    // 3. SELEÇÃO FIXA DE PRODUTOS EM DESTAQUE
    const skusDestaque = ["0000100-13", "0003170", "0001000-5", "0020089"];
    const produtosTop = produtos.filter(produto => skusDestaque.includes(produto.id));

    return (
        <div className="antialiased bg-gray-900 text-white min-h-screen relative">

            <Header />

            <main className="container mx-auto px-4 lg:px-6 py-8 md:py-12">
                {/* ===== Seção de Banner ===== */}
                <section className="fade-in mb-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-gray-800 p-8 rounded-2xl shadow-lg">
                        <div className="text-center lg:text-left">
                            <span className="text-lime-400 font-bold uppercase tracking-wider">PC Gamer Edição Limitada</span>
                            <h1 className="text-4xl md:text-6xl font-black my-4 leading-tight">PERFORMANCE MÁXIMA PARA SEUS JOGOS</h1>
                            <p className="text-gray-300 text-lg mb-8">Equipado com os processadores mais recentes e placas de vídeo de ponta.</p>
                            <button className="bg-lime-500 text-gray-900 font-bold py-4 px-8 rounded-lg text-lg transform hover:scale-105 transition-transform">
                                Ver Oferta Agora <i className="fas fa-arrow-right ml-2"></i>
                            </button>
                        </div>
                        <div className="overflow-visible rounded-xl group">
                            <img src="/imgs/Banner.png" alt="PC Gamer em destaque" className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" />
                        </div>
                    </div>
                </section>

                {/* ===== Seção de Vantagens ===== */}
                <section className="fade-in mb-16">
                    <div className="bg-gray-800/50 p-6 rounded-2xl">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            <div className="flex flex-col items-center p-4">
                                <i className="fas fa-award text-3xl text-lime-400 mb-3"></i>
                                <h6 className="font-bold text-lg mb-1">Garantia Estendida</h6>
                                <p className="text-sm text-gray-400">12 meses para todos os produtos.</p>
                            </div>
                            <div className="flex flex-col items-center p-4">
                                <i className="fas fa-shipping-fast text-3xl text-lime-400 mb-3"></i>
                                <h6 className="font-bold text-lg mb-1">Entrega Rápida</h6>
                                <p className="text-sm text-gray-400">Para todo o Brasil.</p>
                            </div>
                            <div className="flex flex-col items-center p-4">
                                <i className="fas fa-headset text-3xl text-lime-400 mb-3"></i>
                                <h6 className="font-bold text-lg mb-1">Suporte Especializado</h6>
                                <p className="text-sm text-gray-400">Equipe pronta para te ajudar.</p>
                            </div>
                            <div className="flex flex-col items-center p-4">
                                <i className="fas fa-shield-alt text-3xl text-lime-400 mb-3"></i>
                                <h6 className="font-bold text-lg mb-1">Compra 100% Segura</h6>
                                <p className="text-sm text-gray-400">Seus dados protegidos.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ===== Categorias em Destaque ===== */}
                <section id="categorias" className="w-full mb-16">
                    <div>
                        <header className="mb-6 flex items-end justify-between md:mb-8">
                            <h2 className="text-3xl font-black tracking-tight md:text-4xl">Categorias em destaque</h2>
                            <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Ver todas</a>
                        </header>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-5 md:grid-rows-2">
                            <a href="#" className="group relative block h-full min-h-[30rem] w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 md:col-span-2 md:row-span-2" aria-label="Placas de vídeo">
                                <img src="/imgs/BOX_5080-box-card-1.png" alt="Placa de vídeo de última geração" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" loading="lazy" />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                <div className="relative flex h-full flex-col items-start justify-end p-6">
                                    <h3 className="text-2xl font-black md:text-3xl">Placas de Vídeo</h3>
                                </div>
                            </a>

                            <a href="#" className="group relative block h-64 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 md:col-span-2" aria-label="Memórias">
                                <img src="/imgs/memoria-ddr5-kingston-fury-beast-rgb-8gb-5600mhz-black-kf556c40bba-8_163440-removebg-preview1.png" alt="Pente de memória RAM DDR5 com RGB" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" loading="lazy" />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
                                <div className="relative flex h-full flex-col items-start justify-end p-6">
                                    <h3 className="text-xl font-black md:text-2xl">Memoria</h3>
                                </div>
                            </a>

                            <a href="#" className="group relative block h-64 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60" aria-label="Placas-mãe">
                                <img src="/imgs/Plcaca%20mae.png" alt="Placa-mãe para processadores modernos" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" loading="lazy" />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
                                <div className="relative flex h-full flex-col items-start justify-end p-6">
                                    <h3 className="text-xl font-black md:text-2xl">Placas-mãe</h3>
                                </div>
                            </a>

                            <a href="#" className="group relative block h-64 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60" aria-label="Processadores">
                                <img src="/imgs/ryzen-9-9950x-removebg-preview.png" alt="Processador de alta performance" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" loading="lazy" />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
                                <div className="relative flex h-full flex-col items-start justify-end p-6">
                                    <h3 className="text-xl font-black md:text-2xl">Processadores</h3>
                                </div>
                            </a>

                            <a href="#" className="group relative block h-64 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60" aria-label="Placeholder">
                                <img src="/imgs/Armazenamento.png" alt="Placeholder para futura categoria" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" loading="lazy" />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
                                <div className="relative flex h-full flex-col items-start justify-end p-6">
                                    <h3 className="text-xl font-black md:text-2xl">Armazenamento</h3>
                                </div>
                            </a>

                            <a href="#" className="group relative block h-64 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60" aria-label="Placeholder">
                                <img src="/imgs/Fonte.png" alt="Placeholder para futura categoria" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" loading="lazy" />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
                                <div className="relative flex h-full flex-col items-start justify-end p-6">
                                    <h3 className="text-xl font-black md:text-2xl">Fontes</h3>
                                </div>
                            </a>
                        </div>
                    </div>
                </section>

                {/* ===== Produtos da API em Destaque ===== */}
                <section className="w-full py-8">
                    <header className="mb-6 flex items-end justify-between md:mb-8">
                        <h2 className="text-3xl font-black tracking-tight md:text-4xl">Produtos em Destaque</h2>
                    </header>
                    {/* GRID DOS SKUs SELECIONADOS COM CSS CUSTOMIZADO */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {loading ? (
                            <p className="text-gray-400">Carregando estoque...</p>
                        ) : produtosTop.length === 0 ? (
                            <p className="text-gray-400">Nenhum produto em destaque encontrado.</p>
                        ) : (
                            produtosTop.map((produto) => (
                                <div
                                    key={produto.id}
                                    className="product-card-immersive group cursor-pointer"
                                    style={{ backgroundImage: `url(${produto.imagens?.[0]})` }}
                                    onClick={() => navigate(`/produto/${produto.id}`)}
                                >
                                    {/* evita que o clique vá pro card inteiro */}
                                    <a
                                        href={`produtos.html?q=${encodeURIComponent(produto.categoria)}`}
                                        onClick={(e) => e.stopPropagation()}
                                        className="absolute top-4 right-4 z-10 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md hover:bg-blue-700 transition-colors"
                                    >
                                        {produto.categoria}
                                    </a>

                                    <div className="card-content">
                                        <h4 className="font-bold text-lg mb-1 line-clamp-2 text-white">
                                            {produto.nome}
                                        </h4>

                                        <p className="text-xl font-black highlight-accent-text mb-2">
                                            {formatarMoeda(produto.preco)}
                                        </p>

                                        <div className="description">
                                            <p className="text-sm text-gray-300">
                                                {produto.descricao}
                                            </p>
                                        </div>

                                        {/* 3. O BOTÃO COMPRAR: Adiciona ao carrinho e também tem stopPropagation */}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                adicionarAoCarrinho(produto);
                                            }}
                                            className="buy-button highlight-accent font-bold py-2 px-4 rounded-lg text-md w-full text-center block mt-3"
                                        >
                                            Comprar Agora <i className="fas fa-shopping-cart ml-1"></i>
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default App;