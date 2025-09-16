const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Dados simulados para despesas e receitas
const dadosFinanceiros = {
  receitas: [
    { id: 1, categoria: 'Salário', valor: 5000, data: '2024-01-01', tipo: 'receita' },
    { id: 2, categoria: 'Freelance', valor: 1500, data: '2024-01-15', tipo: 'receita' },
    { id: 3, categoria: 'Investimentos', valor: 800, data: '2024-01-20', tipo: 'receita' },
    { id: 4, categoria: 'Salário', valor: 5000, data: '2024-02-01', tipo: 'receita' },
    { id: 5, categoria: 'Freelance', valor: 2000, data: '2024-02-10', tipo: 'receita' },
    { id: 6, categoria: 'Investimentos', valor: 950, data: '2024-02-25', tipo: 'receita' },
  ],
  despesas: [
    { id: 1, categoria: 'Alimentação', valor: 800, data: '2024-01-05', tipo: 'despesa' },
    { id: 2, categoria: 'Transporte', valor: 300, data: '2024-01-08', tipo: 'despesa' },
    { id: 3, categoria: 'Moradia', valor: 1200, data: '2024-01-01', tipo: 'despesa' },
    { id: 4, categoria: 'Lazer', valor: 400, data: '2024-01-12', tipo: 'despesa' },
    { id: 5, categoria: 'Saúde', valor: 250, data: '2024-01-18', tipo: 'despesa' },
    { id: 6, categoria: 'Alimentação', valor: 750, data: '2024-02-05', tipo: 'despesa' },
    { id: 7, categoria: 'Transporte', valor: 320, data: '2024-02-08', tipo: 'despesa' },
    { id: 8, categoria: 'Moradia', valor: 1200, data: '2024-02-01', tipo: 'despesa' },
    { id: 9, categoria: 'Lazer', valor: 500, data: '2024-02-15', tipo: 'despesa' },
    { id: 10, categoria: 'Saúde', valor: 180, data: '2024-02-22', tipo: 'despesa' },
  ]
};

// Função para calcular resumo mensal
function calcularResumoMensal() {
  const resumo = {};
  
  [...dadosFinanceiros.receitas, ...dadosFinanceiros.despesas].forEach(item => {
    const mes = item.data.substring(0, 7); // YYYY-MM
    
    if (!resumo[mes]) {
      resumo[mes] = { mes, receitas: 0, despesas: 0, saldo: 0 };
    }
    
    if (item.tipo === 'receita') {
      resumo[mes].receitas += item.valor;
    } else {
      resumo[mes].despesas += item.valor;
    }
    
    resumo[mes].saldo = resumo[mes].receitas - resumo[mes].despesas;
  });
  
  return Object.values(resumo).sort((a, b) => a.mes.localeCompare(b.mes));
}

// Função para calcular despesas por categoria
function calcularDespesasPorCategoria() {
  const categorias = {};
  
  dadosFinanceiros.despesas.forEach(despesa => {
    if (!categorias[despesa.categoria]) {
      categorias[despesa.categoria] = 0;
    }
    categorias[despesa.categoria] += despesa.valor;
  });
  
  return Object.entries(categorias).map(([categoria, valor]) => ({
    categoria,
    valor
  }));
}

// Função para calcular receitas por categoria
function calcularReceitasPorCategoria() {
  const categorias = {};
  
  dadosFinanceiros.receitas.forEach(receita => {
    if (!categorias[receita.categoria]) {
      categorias[receita.categoria] = 0;
    }
    categorias[receita.categoria] += receita.valor;
  });
  
  return Object.entries(categorias).map(([categoria, valor]) => ({
    categoria,
    valor
  }));
}

// Rotas da API
app.get('/api/resumo-mensal', (req, res) => {
  try {
    const resumo = calcularResumoMensal();
    res.json(resumo);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao calcular resumo mensal' });
  }
});

app.get('/api/despesas-categoria', (req, res) => {
  try {
    const despesas = calcularDespesasPorCategoria();
    res.json(despesas);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao calcular despesas por categoria' });
  }
});

app.get('/api/receitas-categoria', (req, res) => {
  try {
    const receitas = calcularReceitasPorCategoria();
    res.json(receitas);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao calcular receitas por categoria' });
  }
});

app.get('/api/transacoes', (req, res) => {
  try {
    const todasTransacoes = [...dadosFinanceiros.receitas, ...dadosFinanceiros.despesas]
      .sort((a, b) => new Date(b.data) - new Date(a.data));
    res.json(todasTransacoes);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar transações' });
  }
});

app.get('/api/dashboard', (req, res) => {
  try {
    const totalReceitas = dadosFinanceiros.receitas.reduce((sum, item) => sum + item.valor, 0);
    const totalDespesas = dadosFinanceiros.despesas.reduce((sum, item) => sum + item.valor, 0);
    const saldoTotal = totalReceitas - totalDespesas;
    
    res.json({
      totalReceitas,
      totalDespesas,
      saldoTotal,
      resumoMensal: calcularResumoMensal(),
      despesasPorCategoria: calcularDespesasPorCategoria(),
      receitasPorCategoria: calcularReceitasPorCategoria()
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar dados do dashboard' });
  }
});

// Rota de teste
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API funcionando corretamente' });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

