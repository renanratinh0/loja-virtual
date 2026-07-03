import Header from './components/Header';
import Footer from './components/Footer';

export default function SobrePage() {
    return (
        <div className="antialiased bg-gray-900 text-white flex flex-col min-h-screen relative">
            <Header />

            <main className="container mx-auto px-4 lg:px-6 py-8 md:py-16 flex-grow">
                {/* Seção de Título */}
                <section className="text-center fade-in mb-12 md:mb-16">
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight">
                        Apaixonados por <span className="text-lime-400">Performance</span>
                    </h1>
                    <p className="mt-4 text-lg max-w-3xl mx-auto text-gray-300">
                        Conheça a nossa história, nossa missão e os valores que nos movem a oferecer a melhor experiência em hardware do Brasil.
                    </p>
                </section>

                {/* Seção Principal: Nossa Missão e Imagem */}
                <section className="fade-in grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16 md:mb-24" style={{ animationDelay: '0.2s' }}>
                    {/* Coluna de Texto */}
                    <div className="space-y-6 text-gray-300 text-base md:text-lg leading-relaxed">
                        <h2 className="text-3xl font-bold text-white">Nossa Missão</h2>
                        <p>
                            Bem-vindo à <strong className="font-bold text-white">TecnoShop</strong>, o lugar onde a paixão por tecnologia e a busca incessante por performance se encontram. Nascemos do desejo de oferecer não apenas componentes de hardware, mas a solução completa para que gamers, criadores e entusiastas de tecnologia possam montar a máquina dos seus sonhos.
                        </p>
                        <p>
                            Nossa missão é simples: <strong className="text-lime-400">democratizar o acesso ao hardware de alta performance no Brasil.</strong> Acreditamos que todos merecem ter um computador potente, seja para dominar os jogos mais recentes, para produzir conteúdo de alta qualidade ou para trabalhar com máxima eficiência.
                        </p>
                        <p>
                            Para isso, selecionamos a dedo os melhores produtos do mercado, garantindo a estabilidade e a potência que você precisa.
                        </p>
                    </div>
                    {/* Coluna da Imagem */}
                    <div className="rounded-2xl overflow-hidden shadow-2xl">
                        <img 
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1470&auto=format&fit=crop"
                            alt="Equipe da TecnoShop trabalhando em um ambiente moderno"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                </section>

                {/* Seção de Pilares/Valores */}
                <section className="fade-in" style={{ animationDelay: '0.4s' }}>
                    <h2 className="text-3xl font-bold text-white text-center mb-8">Por que escolher a TecnoShop?</h2>
                    <div className="bg-gray-800/50 p-6 rounded-2xl">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            {/* Pilar 1 */}
                            <div className="flex flex-col items-center p-4 bg-gray-900/40 rounded-xl">
                                <i className="fas fa-award text-4xl text-lime-400 mb-4"></i>
                                <h3 className="font-bold text-xl mb-2">Garantia Estendida</h3>
                                <p className="text-sm text-gray-400">Oferecemos tranquilidade com 12 meses de garantia em todos os nossos produtos.</p>
                            </div>
                            {/* Pilar 2 */}
                            <div className="flex flex-col items-center p-4 bg-gray-900/40 rounded-xl">
                                <i className="fas fa-shipping-fast text-4xl text-lime-400 mb-4"></i>
                                <h3 className="font-bold text-xl mb-2">Entrega Rápida</h3>
                                <p className="text-sm text-gray-400">Logística eficiente para que seu setup chegue o mais rápido possível em todo o Brasil.</p>
                            </div>
                            {/* Pilar 3 */}
                            <div className="flex flex-col items-center p-4 bg-gray-900/40 rounded-xl">
                                <i className="fas fa-headset text-4xl text-lime-400 mb-4"></i>
                                <h3 className="font-bold text-xl mb-2">Suporte Especializado</h3>
                                <p className="text-sm text-gray-400">Nossa equipe é formada por entusiastas que entendem do assunto e estão prontos para ajudar.</p>
                            </div>
                            {/* Pilar 4 */}
                            <div className="flex flex-col items-center p-4 bg-gray-900/40 rounded-xl">
                                <i className="fas fa-shield-alt text-4xl text-lime-400 mb-4"></i>
                                <h3 className="font-bold text-xl mb-2">Compra 100% Segura</h3>
                                <p className="text-sm text-gray-400">Seus dados protegidos com as mais avançadas tecnologias de segurança.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
