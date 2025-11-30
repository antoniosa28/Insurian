// src/components/SinistroCard.jsx
import React from 'react';

const SinistroCard = ({ sinistro, onSelectSinistro }) => {
    // Define a classe de cor com base no status
    let statusClass = 'status-default';
    if (sinistro.status === 'Processado' && sinistro.aprovado) {
        statusClass = 'status-aprovado';
    } else if (sinistro.status === 'Analisando') {
        statusClass = 'status-analisando';
    } else if (sinistro.status === 'Pendente Upload') {
        statusClass = 'status-pendente';
    } else if (sinistro.status === 'Processado' && !sinistro.aprovado) {
        statusClass = 'status-rejeitado';
    }

    return (
        <div className="sinistro-card" onClick={() => onSelectSinistro(sinistro)}>
            <div className="info-area">
                <span className="sinistro-id"># {sinistro.id}</span>
                <span className="sinistro-data">{sinistro.data}</span>
            </div>
            <div className="main-area">
                <h3>{sinistro.segurado}</h3>
                <p>Produto: {sinistro.produto}</p>
            </div>
            <div className={`status-tag ${statusClass}`}>
                {sinistro.status}
            </div>
            <div className="action-area">
                <button>Ver Detalhes &gt;</button>
            </div>
        </div>
    );
};

export default SinistroCard;