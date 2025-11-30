// src/mockData.js

export const mockApólice = {
    numero: '987654321',
    segurado: 'Empresa Alpha Ltda.',
    produto: 'Seguro Frota Pesada',
    coberturas: [
        { nome: 'Colisão', limite: 'R$ 100.000,00', aplicavel: true },
        { nome: 'Roubo/Furto', limite: 'Valor de Mercado', aplicavel: false }
    ],
    exclusoes: ['Dano causado por fenômenos da natureza', 'Uso indevido do veículo']
};

export const mockRelatório = {
    decisaoFinal: 'Cobertura Aplicável',
    sinistroId: '1001',
    ocorrenciaDetectada: 'Colisão frontal em rodovia',
    coberturaAplicavel: 'Colisão (R$ 100.000,00)',
    exclusoesDetectadas: 'Nenhuma exclusão detectada.',
    grauDanoEstimado: 'Médio (50% do valor do bem)',
    detalhesAnalise: 'O sistema de visão identificou impacto em alta velocidade. A apólice cobre colisão.',
};

export const mockSinistros = [
    { id: '1001', data: '2025-11-20', produto: 'Automóvel', status: 'Processado', aprovado: true },
    { id: '1002', data: '2025-11-21', produto: 'Transporte de Cargas', status: 'Analisando', aprovado: false },
    { id: '1003', data: '2025-11-19', produto: 'Automóvel', status: 'Pendente Upload', aprovado: false },
];