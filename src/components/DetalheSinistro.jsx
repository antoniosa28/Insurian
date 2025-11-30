// src/components/DetalheSinistro.jsx
import React from 'react';
import { mockApólice } from '../mockData'; // Usamos a Apólice Mockada

const DetalheSinistro = ({ sinistro, onProcessar, onVoltar }) => {
    const apolice = mockApólice; // Apólice relacionada ao sinistro

    return (
        <div className="detalhe-container">
            <button className="back-button" onClick={onVoltar}>&lt; Voltar para Dashboard</button>
            
            <h2>Detalhes do Sinistro #{sinistro.id}</h2>

            <div className="grid-2-cols">
                {/* Coluna de Informações do Sinistro */}
                <div className="card info-card">
                    <h3>Informações Básicas</h3>
                    <p><strong>Segurado:</strong> {sinistro.segurado}</p>
                    <p><strong>Produto:</strong> {sinistro.produto}</p>
                    <p><strong>Data:</strong> {sinistro.data}</p>
                    <p><strong>Status Atual:</strong> <span className="status-tag status-analisando">{sinistro.status}</span></p>
                </div>
                
                {/* Coluna de Apólice */}
                <div className="card apolice-card">
                    <h3>Dados da Apólice</h3>
                    <p><strong>Número:</strong> {apolice.numero}</p>
                    <p><strong>Coberturas Encontradas:</strong></p>
                    <ul>
                        {apolice.coberturas.map((cob, index) => (
                            <li key={index} className={cob.aplicavel ? 'cobertura-ok' : 'cobertura-nao'}>
                                {cob.nome} ({cob.limite})
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Simulação de Upload e Processamento */}
            <div className="process-area card">
                <h3>Análise Automática Insurian.Ai</h3>
                <p>1. Upload de Vídeos/Fotos do Sinistro (Simulado)</p>
                <div className="upload-box">
                    <span>

[Image of a file upload icon]
</span>
                    <p>Arraste e solte arquivos aqui</p>
                </div>
                
                <button 
                    className="btn-primary large-button" 
                    onClick={onProcessar}
                    disabled={sinistro.status === 'Processado'} // Desabilita se já foi processado
                >
                    {sinistro.status === 'Processado' ? 'Processamento Concluído' : 'Processar Sinistro (Gerar Relatório)'}
                </button>
            </div>
        </div>
    );
};

export default DetalheSinistro;