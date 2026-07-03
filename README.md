# 🛒 TecnoStoreBR  
> **Plataforma de E-commerce de Hardware em React**
![Screenshot da aplicação](screencapture.png)
Um projeto de e-commerce construído como uma *Single Page Application (SPA)* que demonstra habilidades avançadas em desenvolvimento front-end moderno, consumo de APIs dinâmicas e **lógica de negócios focada no mundo real**.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JSON Server](https://img.shields.io/badge/JSON_Server-333333?style=for-the-badge&logo=json&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

---

## 📖 Índice
- [Sobre o Projeto](#-sobre-o-projeto)
- [Como Rodar Localmente (Ligar os Motores)](#-como-rodar-localmente-ligar-os-motores)
- [Funcionalidades e Diferenciais](#-funcionalidades-e-diferenciais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Licença](#-licença)
- [Contato](#-contato)

---

## 📝 Sobre o Projeto
Este repositório contém o código-fonte da **TecnoStoreBR**, uma plataforma totalmente refatorada para uma arquitetura moderna usando React e React Router. 

O objetivo aqui vai muito além de ser apenas uma "vitrine visual". O projeto foi meticulosamente desenhado para simular as operações reais e os gargalos de um marketplace de hardware. Desde o gerenciamento assíncrono do carrinho de compras e rotas dinâmicas, até a filtragem rigorosa de estoque consumindo uma API REST simulada. Ele serve como peça central do meu portfólio, exibindo não apenas domínio em front-end, mas uma **visão operacional clara de TI e varejo**.

---

## ⚙️ Como Rodar Localmente (Ligar os Motores)

A aplicação é dividida entre o *Frontend* (React/Vite) e uma *API Mockada* (JSON Server) que atua como nosso banco de dados. Você precisará rodar ambos em paralelo.

**Pré-requisitos:** Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.

**1. Instalação**  
Clone este repositório e instale as dependências:
```bash
git clone https://github.com/renanratinh0/loja-virtual.git
cd loja-virtual
npm install
```

**2. Iniciar a API Mock (O Back-end)**  
A aplicação consome um robusto arquivo de dados `dbTeste.json`. Para disponibilizá-lo, abra um terminal e rode:
```bash
npm run server
```
*(Ou `npx json-server dbTeste.json --port 3000`). Mantenha este terminal aberto.*

**3. Iniciar o Frontend**  
Abra uma **nova aba** no seu terminal, na mesma pasta, e inicie a aplicação Vite:
```bash
npm run dev
```
🎉 Pronto! Acesse a loja no seu navegador (geralmente em `http://localhost:5173/`).

---

## 🚀 Funcionalidades e Diferenciais

O desenvolvimento priorizou a **performance** (SPA) e uma **User Experience (UX)** fluida e imersiva.

### 🛍️ Catálogo e Roteamento Dinâmico
- **Navegação Instantânea:** Arquitetura baseada em `React Router DOM`, garantindo zero recarregamento de página (*page reloads*).
- **Consumo Otimizado:** A vitrine consome dados via `fetch` de forma assíncrona, tratando *loading states* e exibindo os componentes com agilidade.
- **Filtros em Tempo Real:** O grid principal reage imediatamente a parâmetros de URL e filtros visuais (por categoria ou disponibilidade em estoque).

### 🔍 Página de Produto Detalhada
- **Rotas Parametrizadas (`/produto/:id`):** Capturam o SKU exato do produto e carregam seus dados exclusivos.
- **Imersão:** Galeria de imagens, detalhamento técnico e validação de limite de estoque antes de permitir a interação de compra.

### 🛒 Carrinho de Compras Global
- **Gestão de Estado Centralizada:** O carrinho é operado em toda a aplicação usando a poderosa `Context API` do React.
- **Painel Lateral (Offcanvas):** Permite checar o resumo, alterar quantidades e excluir produtos sem perder o contexto da navegação, com os valores recalculados instantaneamente.
- **Prevenção de Falhas:** Bloqueio inteligente que impede a inserção de produtos que atingiram o limite de estoque disponível.

---

## 🛠️ Tecnologias Utilizadas

- **Ecossistema Front-end:** React (v19), Vite (Build Tool ultra-rápida), React Router DOM (v7).
- **Estilização e UI:** Tailwind CSS (via CDN) orquestrando classes utilitárias e CSS customizado para garantir efeitos Premium (como *Glassmorphism*, gradientes vibrantes e transições suaves).
- **Back-end & Mock:** JSON Server atuando como uma API RESTful completa e realista.

---

## 👨‍💻 A Lógica de Negócio (O Diferencial)

Atuo profissionalmente como **Programador de Sistemas de Informação** em uma varejista de hardware real. Minha rotina combina o desenvolvimento técnico de software com a resolução de operações críticas de negócio. Essa vivência de "chão de fábrica" moldou a engenharia deste projeto:

1. **Controle de Estoque e Vendas:** A vivência gerindo integrações de marketplaces e sistemas internos me ensinou a tratar a frustração do usuário de forma preventiva. A aplicação lida proativamente com produtos esgotados e impede falhas tardias de checkout.
2. **Integração Operacional e Fiscal:** O contato diário com emissão de NF-e e processos de back-office resultou na modelagem madura do `dbTeste.json`. Ele não possui apenas dados rasos de front-end, mas simula uma estrutura de campos essenciais para um ERP de verdade.
3. **Tratamento Pesado de Dados:** As informações do banco passaram por densos processos de limpeza (Expressões Regulares, scripts Python e manipulação de grandes volumes de planilhas) antes de tocarem a UI, garantindo dados consistentes e uma renderização impecável.

---

## 📜 Licença

Este projeto é de **propriedade intelectual exclusiva** e possui todos os direitos reservados.
É expressamente proibido copiar, clonar, distribuir, modificar ou criar trabalhos derivados a partir deste código para quaisquer fins sem autorização prévia. 

*Este repositório existe exclusivamente com caráter de vitrine técnica e demonstração de portfólio.*

---

## 📫 Contato

Vamos conversar sobre tecnologia, e-commerce ou novas oportunidades?

- 💼 **LinkedIn:** [Renan Carvalho Cavalcante](https://www.linkedin.com/in/renan-carvalho-cavalcante-74095b237/)  
- 🐙 **GitHub:** [@renanratinh0](https://github.com/renanratinh0)  
- ✉️ **Email:** renanratinho00@gmail.com
