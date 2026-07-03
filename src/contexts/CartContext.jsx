import { createContext, useState, useEffect, useContext } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [carrinho, setCarrinho] = useState(() => {
        const salvo = localStorage.getItem('carrinho');
        return salvo ? JSON.parse(salvo) : [];
    });
    const [carrinhoAberto, setCarrinhoAberto] = useState(false);

    useEffect(() => {
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
    }, [carrinho]);

    const adicionarAoCarrinho = (produto, quantidade = 1) => {
        setCarrinho((carrinhoAtual) => {
            const itemExistente = carrinhoAtual.find(item => item.id === produto.id);
            if (itemExistente) {
                return carrinhoAtual.map(item =>
                    item.id === produto.id ? { ...item, quantidade: item.quantidade + quantidade } : item
                );
            }
            return [...carrinhoAtual, { ...produto, quantidade }];
        });
        setCarrinhoAberto(true);
    };

    const removerDoCarrinho = (produtoId) => {
        // TODO: as vezes não atualiza a tela qd deleta o ultimo, checar dps
        setCarrinho(carrinhoAtual => carrinhoAtual.filter(item => item.id !== produtoId));
    };

    const alterarQuantidade = (produtoId, delta) => {
        setCarrinho(carrinhoAtual => {
            return carrinhoAtual.map(item => {
                if (item.id === produtoId) {
                    const novaQtd = item.quantidade + delta;
                    return { ...item, quantidade: novaQtd > 0 ? novaQtd : 1 };
                }
                return item;
            });
        });
    };

    const limparCarrinho = () => {
        setCarrinho([]);
    };

    const totalItensCarrinho = carrinho.reduce((total, item) => total + item.quantidade, 0);
    const valorTotalCarrinho = carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);

    return (
        <CartContext.Provider value={{
            carrinho,
            carrinhoAberto,
            setCarrinhoAberto,
            adicionarAoCarrinho,
            removerDoCarrinho,
            alterarQuantidade,
            limparCarrinho,
            totalItensCarrinho,
            valorTotalCarrinho
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
