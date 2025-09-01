// frontend/src/components/MetricsDashboard.js

import { useState, useEffect } from 'react';

function MetricsDashboard() {
  const [metrics, setMetrics] = useState({ deliveredCount: 0 });

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch('http://localhost:3001/metrics');
        const data = await response.json();
        setMetrics(data);
      } catch (error) {
        console.error("Erro ao buscar métricas:", error);
      }
    };

    fetchMetrics(); // Busca na primeira vez
    const intervalId = setInterval(fetchMetrics, 3000); // Atualiza a cada 3 segundos

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="metrics-dashboard">
      <h2>Métricas da Operação</h2>
      <div className="metric-card">
        <span className="metric-value">{metrics.deliveredCount}</span>
        <span className="metric-label">Entregas Realizadas</span>
      </div>
    </div>
  );
}

export default MetricsDashboard;