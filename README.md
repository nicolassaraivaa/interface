# 💸 FinanSys Interface

**FinanSys Interface** é a aplicação front-end do FinanSys, responsável por fornecer uma interface intuitiva e responsiva para o gerenciamento financeiro pessoal.  
Com ela, é possível visualizar categorias, transações, balanços e evolução financeira mensal de forma clara e prática.

---

## 🚀 Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Axios](https://axios-http.com/)
- [Firebase](https://firebase.google.com/) — **autenticação e/ou serviços do Firebase**
- [React Toastify](https://fkhadra.github.io/react-toastify/introduction)
- [Recharts](https://recharts.org/)

---

## 📌 Funcionalidades

- **Categorias**
  - Listar categorias existentes.

- **Transações**
  - Listar, deletar e cadastrar transações.
  - Exibir balanço financeiro (receitas, despesas e saldo).
  - Visualizar evolução financeira mensal em gráficos (Recharts).

- **Experiência do Usuário**
  - Autenticação via **Firebase** (configure os provedores no Console do Firebase).
  - Notificações de feedback (sucesso/erro) com **React Toastify**.
  - Ícones modernos com **Lucide React**.
  - UI responsiva com **Tailwind CSS**.

---

## 🛠️ Como rodar o projeto

1. Clone o repositório:
   ```bash
   gh repo clone nicolassaraivaa/FinanSys-interface
   

2. Instale as dependências:
   ```bash
   npm install


3. Configure as variáveis de ambiente (.env):
   ```bash
   VITE_FIREBASE_API_KEY=SUA_FIREBASE_API_KEY
   VITE_FIREBASE_AUTH_DOMAIN=SUA_FIREBASE_AUTH_DOMAIN
   VITE_FIREBASE_PROJECT_ID=SUA_FIREBASE_PROJECT_ID
   VITE_FIREBASE_STORAGE_BUCKET=SUA_FIREBASE_STORAGE_BUCKET
   VITE_FIREBASE_MESSAGING_SENDER_ID=SUA_FIREBASE_MESSAGING_SENDER_ID
   VITE_FIREBASE_APP_ID=SUA_FIREBASE_APP_ID


4. Inicie o servidor:
   ```bash
   npm run dev


## 🔗 Repositórios Relacionados

- [FinanSys API  (Back-end)](https://github.com/nicolassaraivaa/FinanSys-api)
