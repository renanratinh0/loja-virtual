import Header from './components/Header';
import Footer from './components/Footer';

export default function ContatoPage() {
    return (
        <div className="antialiased bg-gray-900 text-white flex flex-col min-h-screen relative">
            <Header />

            <main className="container mx-auto px-4 lg:px-6 py-8 md:py-16 flex-grow">
                {/* Seção de Título */}
                <section className="text-center fade-in mb-12 md:mb-16">
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight">
                        Fale <span className="text-lime-400">Conosco</span>
                    </h1>
                    <p className="mt-4 text-lg max-w-3xl mx-auto text-gray-300">
                        Tem alguma dúvida, sugestão ou precisa de suporte? Nossa equipe está pronta para te ajudar. Preencha o formulário ou utilize um de nossos canais de atendimento.
                    </p>
                </section>

                {/* Seção Principal: Informações e Formulário */}
                <section className="fade-in grid grid-cols-1 lg:grid-cols-2 gap-12 items-start" style={{ animationDelay: '0.2s' }}>
                    {/* Coluna de Informações de Contato */}
                    <div className="space-y-8 bg-gray-800/50 p-8 rounded-2xl border border-gray-700">
                        <h2 className="text-3xl font-bold text-white mb-6">Nossos Canais</h2>

                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <i className="fas fa-map-marker-alt text-2xl text-lime-400 mt-1"></i>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-white">Nosso "Escritório"</h3>
                                <p className="text-gray-400">Avenida dos Algoritmos, 101 - Torre Tech</p>
                                <p className="text-gray-400">Vale do Silício, São Paulo - SP, 0404-404</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <i className="fab fa-whatsapp text-2xl text-lime-400 mt-1"></i>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-white">WhatsApp</h3>
                                <p className="text-gray-400">Entre em contato para vendas e suporte rápido.</p>
                                <a href="#" className="text-lime-400 hover:text-lime-300 transition-colors">(11) 99999-8888</a>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <i className="fas fa-envelope text-2xl text-lime-400 mt-1"></i>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-white">E-mail</h3>
                                <p className="text-gray-400">Para questões gerais e parcerias.</p>
                                <a href="mailto:renanratinho00@gmail.com" className="text-lime-400 hover:text-lime-300 transition-colors">renanratinho00@gmail.com</a>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <i className="fas fa-clock text-2xl text-lime-400 mt-1"></i>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-white">Horário de Atendimento</h3>
                                <p className="text-gray-400">Segunda a Sexta: 9:00 às 18:00</p>
                                <p className="text-gray-400">Sábado: 9:00 às 13:00</p>
                            </div>
                        </div>
                    </div>

                    {/* Coluna do Formulário */}
                    <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700">
                        <h2 className="text-3xl font-bold text-white mb-6">Envie uma Mensagem</h2>
                        <form action="#" method="POST" className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Seu nome</label>
                                <input type="text" name="name" id="name" required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-lime-400 focus:border-lime-400 focus:outline-none transition" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Seu e-mail</label>
                                <input type="email" name="email" id="email" required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-lime-400 focus:border-lime-400 focus:outline-none transition" />
                            </div>
                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Assunto</label>
                                <input type="text" name="subject" id="subject" required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-lime-400 focus:border-lime-400 focus:outline-none transition" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Sua mensagem</label>
                                <textarea name="message" id="message" rows="5" required className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-lime-400 focus:border-lime-400 focus:outline-none transition"></textarea>
                            </div>
                            <div>
                                <button type="submit" className="bg-lime-500 text-gray-900 font-bold py-3 px-6 rounded-lg w-full text-lg transition transform hover:scale-105">
                                    Enviar Mensagem <i className="fas fa-paper-plane ml-2"></i>
                                </button>
                            </div>
                        </form>
                    </div>
                </section>

                {/* ===== NOVA SEÇÃO DE REDES SOCIAIS ===== */}
                <section className="fade-in mt-16 md:mt-24 text-center" style={{ animationDelay: '0.4s' }}>
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
                        Conecte-se Conosco nas <span className="text-lime-400">Redes</span>
                    </h2>
                    <p className="mt-2 mb-12 text-lg max-w-2xl mx-auto text-gray-400">
                        Acompanhe nossas novidades, promoções e bastidores. Faça parte da nossa comunidade!
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                        {/* Card GitHub */}
                        <a href="https://github.com/renanratinh0" target="_blank" rel="noreferrer" className="group block bg-gray-800/50 p-8 rounded-2xl transition-all duration-300 hover:bg-gray-800 hover:-translate-y-2 border border-transparent hover:border-gray-400">
                            <i className="fab fa-github fa-4x text-gray-400 transition-colors group-hover:text-white"></i>
                            <h3 className="font-bold text-xl mt-4 text-white">GitHub</h3>
                            <p className="text-sm text-gray-500">/renanratinh0</p>
                        </a>
                        {/* Card Facebook */}
                        <a href="#" target="_blank" rel="noreferrer" className="group block bg-gray-800/50 p-8 rounded-2xl transition-all duration-300 hover:bg-gray-800 hover:-translate-y-2 border border-transparent hover:border-blue-500">
                            <i className="fab fa-facebook-f fa-4x text-gray-400 transition-colors group-hover:text-blue-500"></i>
                            <h3 className="font-bold text-xl mt-4 text-white">Facebook</h3>
                            <p className="text-sm text-gray-500">/renan.carvalho.c</p>
                        </a>
                        {/* Card email */}
                        <a href="mailto:renanratinho00@gmail.com" className="group block bg-gray-800/50 p-8 rounded-2xl transition-all duration-300 hover:bg-gray-800 hover:-translate-y-2 border border-transparent hover:border-lime-400">
                            <i className="fas fa-envelope fa-4x text-gray-400 transition-colors group-hover:text-lime-400"></i>
                            <h3 className="font-bold text-xl mt-4 text-white">Email</h3>
                            <p className="text-sm text-gray-500">Envie uma mensagem</p>
                        </a>
                        {/* Card X/Twitter */}
                        <a href="#" target="_blank" rel="noreferrer" className="group block bg-gray-800/50 p-8 rounded-2xl transition-all duration-300 hover:bg-gray-800 hover:-translate-y-2 border border-transparent hover:border-gray-400">
                            <i className="fab fa-x-twitter fa-4x text-gray-400 transition-colors group-hover:text-white"></i>
                            <h3 className="font-bold text-xl mt-4 text-white">X (Twitter)</h3>
                            <p className="text-sm text-gray-500">@renan.carvalho.c</p>
                        </a>
                        {/* Card Instagram */}
                        <a href="https://www.instagram.com/renan.carvalho.c/" target="_blank" rel="noreferrer" className="group block bg-gray-800/50 p-8 rounded-2xl transition-all duration-300 hover:bg-gray-800 hover:-translate-y-2 border border-transparent hover:border-pink-500">
                            <i className="fab fa-instagram fa-4x text-gray-400 transition-colors group-hover:text-pink-500"></i>
                            <h3 className="font-bold text-xl mt-4 text-white">Instagram</h3>
                            <p className="text-sm text-gray-500">@renan.carvalho.c</p>
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
