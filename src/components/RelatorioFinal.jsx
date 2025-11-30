// src/components/RelatorioFinal.jsx
import React from 'react';

const RelatorioFinal = ({ relatorio, onVoltar }) => {
    // Determina a cor com base na decisão final
    const decisaoClass = relatorio.decisaoFinal.includes('Aplicável') ? 'success' : 'danger';

    return (
        <div className="relatorio-container">
            <button className="back-button" onClick={onVoltar}>&lt; Voltar para Dashboard</button>

            <h2>Relatório Automático de Decisão de Cobertura</h2>
            <p className="data-relatorio">Gerado em: {relatorio.dataGeracao}</p>
            
            {/* Destaque da Decisão Final */}
            <div className={`decisao-final-box ${decisaoClass}`}>
                <h3>Decisão Final: **{relatorio.decisaoFinal}**</h3>
            </div>
            
            <div className="relatorio-content grid-2-cols">
                {/* Coluna de Análise Visual (Visão Computacional) */}
                <div className="card analise-card">
                    <h4>Análise Visual do Evento</h4>
                    <p><strong>Ocorrência Detectada:</strong> {relatorio.ocorrenciaDetectada}</p>
                    <p><strong>Grau Estimado de Dano:</strong> {relatorio.grauDanoEstimado}</p>
                    <p className="text-muted">*(Simulação de IA analisando fotos/vídeos)*</p>
                </div>
                
                {/* Coluna de Análise Documental (Interpretação de Contrato) */}
                <div className="card analise-card">
                    <h4>Análise de Cobertura (Apólice + CG)</h4>
                    <p><strong>Cobertura Aplicável:</strong> {relatorio.coberturaAplicavel}</p>
                    <p><strong>Exclusões Detectadas:</strong> {relatorio.exclusoesDetectadas}</p>
                    <p className="text-muted">*(Simulação de IA lendo apólice e CG)*</p>
                </div>
            </div>

            <div className="card full-width-card">
                <h3>Detalhamento da Decisão</h3>
                <p>{relatorio.detalhesAnalise}</p>
            </div>

            <div className="action-area-report">
                <button className="btn-success large-button">Aprovar Indenização e Fechar Sinistro</button>
            </div>
        </div>
    );
};

export default RelatorioFinal;