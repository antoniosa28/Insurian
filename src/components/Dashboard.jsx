// src/components/Dashboard.jsx
import React from 'react';
import SinistroCard from './SinistroCard';

const Dashboard = ({ sinistros, onSelectSinistro }) => {
    return (
        <div className="dashboard-container">
            <h2>Gestão de Sinistros ({sinistros.length} Ativos)</h2>
            <div className="sinistro-list">
                {sinistros.map(sinistro => (
                    <SinistroCard 
                        key={sinistro.id} 
                        sinistro={sinistro} 
                        onSelectSinistro={onSelectSinistro}
                    />
                ))}
            </div>
        </div>
    );
};

export default Dashboard;