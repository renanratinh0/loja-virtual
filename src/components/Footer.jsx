import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-gray-950 border-t border-gray-800 mt-auto">
            <div className="container px-6 py-12 mx-auto">
                <div className="flex flex-col items-center text-center">
                    <Link to="/" className="text-3xl font-black tracking-tighter text-white">
                        Tecno<span className="text-lime-400">Shop</span>
                    </Link>

                    <div className="flex flex-wrap justify-center mt-6 -mx-4">
                        <Link to="/" className="mx-4 text-sm text-gray-400 hover:text-lime-400 transition-colors">Início</Link>
                        <Link to="/produtos" className="mx-4 text-sm text-gray-400 hover:text-lime-400 transition-colors">Produtos</Link>
                        <Link to="/sobre" className="mx-4 text-sm text-gray-400 hover:text-lime-400 transition-colors">Sobre</Link>
                        <Link to="/contato" className="mx-4 text-sm text-gray-400 hover:text-lime-400 transition-colors">Contato</Link>
                    </div>
                </div>

                <hr className="my-8 border-gray-700" />

                <div className="flex flex-col items-center sm:flex-row sm:justify-between">
                    <div className="text-center sm:text-left">
                        <p className="text-sm text-gray-500">
                            © <span id="current-year">{new Date().getFullYear()}</span> Todos os direitos reservados.
                        </p>
                        <p className="text-sm text-gray-400 mt-2 sm:mt-1">
                            Desenvolvido por <a href="https://renanratinh0.github.io/renanratinh0/" target="_blank" rel="noreferrer" className="text-lime-400 hover:underline">Renan Carvalho Cavalcante</a>.
                        </p>
                    </div>

                    <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                        <a href="https://github.com/renanratinh0" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors text-2xl" aria-label="GitHub">
                            <i className="fab fa-github"></i>
                        </a>
                        <a href="https://www.instagram.com/renan.carvalho.c/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-pink-500 transition-colors text-2xl" aria-label="Instagram">
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a href="mailto:renanratinho00@gmail.com" className="text-gray-400 hover:text-lime-400 transition-colors text-2xl" aria-label="Email">
                            <i className="fas fa-envelope"></i>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
