// src/App.jsx
import React, { useState } from 'react';
import { mockSinistros, mockRelatório } from './mockData';
import Dashboard from './components/Dashboard';
import DetalheSinistro from './components/DetalheSinistro';
import RelatorioFinal from './components/RelatorioFinal';

function App() {
  // Estado para controlar a tela atual: 'Dashboard', 'Detalhe', 'Relatório'
  const [view, setView] = useState('Dashboard'); 
  
  // Estado para armazenar o Sinistro selecionado
  const [sinistroEmFoco, setSinistroEmFoco] = useState(mockSinistros[0]); // Começa com o primeiro para testes

  // --- Funções de Fluxo ---

  const handleSelectSinistro = (sinistro) => {
    setSinistroEmFoco(sinistro);
    // Se o sinistro já está processado, vai direto para o Relatório, senão vai para os Detalhes
    if (sinistro.status === 'Processado') {
        setView('Relatório');
    } else {
        setView('Detalhe');
    }
  };

  const handleProcessarSinistro = () => {
    // Simula a chamada da API do Node.js que retorna o relatório.
    // Na vida real, você faria uma requisição POST aqui.
    
    // Simula a mudança de status do sinistro
    const sinistroAtualizado = { ...sinistroEmFoco, status: 'Processado', aprovado: mockRelatório.decisaoFinal.includes('Aplicável') };
    setSinistroEmFoco(sinistroAtualizado);

    // Navega para a tela de Relatório
    setView('Relatório');
  };

  const handleVoltarDashboard = () => {
    setSinistroEmFoco(null);
    setView('Dashboard');
  };

  // --- Renderização Condicional ---
  
  const renderView = () => {
    if (view === 'Dashboard') {
      return <Dashboard sinistros={mockSinistros} onSelectSinistro={handleSelectSinistro} />;
    }
    if (view === 'Detalhe' && sinistroEmFoco) {
      return <DetalheSinistro sinistro={sinistroEmFoco} onProcessar={handleProcessarSinistro} onVoltar={handleVoltarDashboard} />;
    }
    if (view === 'Relatório' && sinistroEmFoco) {
      // Passa o mockRelatório para a visualização
      return <RelatorioFinal relatorio={mockRelatório} onVoltar={handleVoltarDashboard} />;
    }
    return <Dashboard sinistros={mockSinistros} onSelectSinistro={handleSelectSinistro} />;
  };

  return (
    <div className="app-container">
      <header>
        <div className="logo">Insurian.Ai</div>
        <div className="tagline">O Futuro da Regulação de Sinistros</div>
      </header>
      {renderView()}
    </div>
  );
}

export default App;