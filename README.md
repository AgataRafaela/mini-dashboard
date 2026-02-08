# Mini Banking Dashboard – Frontend Test

Mini dashboard financeiro desenvolvido como resposta a um **teste técnico de Frontend**, simulando um recorte de um app banking/Web3 (RWA), com foco em arquitetura, qualidade de código e UX.

## 🧩 Funcionalidades

- **Dashboard**
  - Saldo disponível
  - Quantidade de transações
  - Status de KYC (simulado)
  - Últimas transações

- **Transações**
  - Listagem de entradas e saídas
  - Atualização dinâmica após novas operações

- **Nova Operação**
  - Formulário para simular transferência
  - Atualização do saldo e histórico
  - Redirecionamento após confirmação

## 🛠️ Tecnologias

- React
- Next.js 
- TypeScript
- SCSS
- Context API
- Google Material Icons

## 🧠 Decisões Técnicas

- Uso de **Context API** para gerenciamento simples de estado global (saldo e transações).
- Dados mockados conforme escopo do desafio.
- **SCSS Modules** para estilos escopados e organização visual.
- Estrutura separando páginas, componentes, contexto e estilos.
- Layout responsivo com foco em clareza e hierarquia visual.


## ▶️ Como Rodar

```bash
npm install
npm run dev
```

## 🚀 Possíveis Melhorias

- Persistência de dados
- Filtros e ordenação de transações
- Validações mais completas
- Testes automatizados