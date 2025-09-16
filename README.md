# Painel de Controle Financeiro

Um painel de controle financeiro desenvolvido para simular a gestão de despesas e receitas, permitindo visualizar gráficos e relatórios dinâmicos.

## Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web para Node.js
- **CORS** - Middleware para permitir requisições cross-origin

### Frontend
- **React.js** - Biblioteca JavaScript para interfaces de usuário
- **Recharts** - Biblioteca de gráficos para React
- **Axios** - Cliente HTTP para consumo de APIs
- **Tailwind CSS** - Framework CSS utilitário
- **Shadcn/UI** - Componentes de interface reutilizáveis
- **Lucide React** - Ícones para React

## Funcionalidades

### Dashboard
- **Cards de Resumo**: Exibe totais de receitas, despesas e saldo
- **Gráfico de Barras**: Comparação mensal entre receitas e despesas
- **Gráfico de Linha**: Evolução do saldo ao longo do tempo
- **Gráficos de Pizza**: Distribuição de despesas e receitas por categoria
- **Tabelas de Detalhes**: Resumo detalhado por categoria

### Transações
- **Lista Completa**: Visualização de todas as transações
- **Filtros Avançados**: Busca por categoria, tipo e categoria específica
- **Cards de Resumo**: Totais das transações filtradas
- **Interface Intuitiva**: Design responsivo com badges coloridos

## Estrutura do Projeto

```
painel-financeiro/
├── backend/
│   ├── server.js          # Servidor Express principal
│   ├── package.json       # Dependências do backend
│   └── server.log         # Logs do servidor
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx      # Componente do dashboard
│   │   │   ├── TransactionList.jsx # Componente de transações
│   │   │   └── ui/               # Componentes de interface
│   │   ├── App.jsx               # Componente principal
│   │   ├── App.css               # Estilos principais
│   │   └── main.jsx              # Ponto de entrada
│   ├── index.html                # Template HTML
│   └── package.json              # Dependências do frontend
└── README.md                     # Documentação
```

## Como Executar

### Backend
```bash
cd backend
npm install
npm start
```
O servidor será executado na porta 3001.

### Frontend
```bash
cd frontend
pnpm install
pnpm run dev --host
```
A aplicação será executada na porta 5173.

## APIs Disponíveis

### Endpoints do Backend

- `GET /api/health` - Verificação de saúde da API
- `GET /api/dashboard` - Dados completos do dashboard
- `GET /api/resumo-mensal` - Resumo mensal de receitas e despesas
- `GET /api/despesas-categoria` - Despesas agrupadas por categoria
- `GET /api/receitas-categoria` - Receitas agrupadas por categoria
- `GET /api/transacoes` - Lista completa de transações

### Exemplo de Resposta da API

```json
{
  "totalReceitas": 15250,
  "totalDespesas": 5900,
  "saldoTotal": 9350,
  "resumoMensal": [
    {
      "mes": "2024-01",
      "receitas": 7300,
      "despesas": 2950,
      "saldo": 4350
    }
  ],
  "despesasPorCategoria": [
    {
      "categoria": "Alimentação",
      "valor": 1550
    }
  ],
  "receitasPorCategoria": [
    {
      "categoria": "Salário",
      "valor": 10000
    }
  ]
}
```

## Destaques do Projeto

- **Gráficos Dinâmicos**: Visualizações interativas usando Recharts
- **Consumo de API**: Integração completa entre frontend e backend
- **Componentes Reutilizáveis**: Arquitetura modular e escalável
- **Design Intuitivo**: Interface responsiva e amigável
- **Filtros Avançados**: Sistema de busca e filtros na lista de transações
- **Dados Simulados**: Backend com dados realistas para demonstração

## Configuração CORS

O backend está configurado para aceitar requisições de qualquer origem, facilitando o desenvolvimento e testes locais.

## Responsividade

A aplicação é totalmente responsiva, adaptando-se a diferentes tamanhos de tela:
- Desktop: Layout em grid com múltiplas colunas
- Tablet: Layout adaptado para telas médias
- Mobile: Layout em coluna única com navegação otimizada

