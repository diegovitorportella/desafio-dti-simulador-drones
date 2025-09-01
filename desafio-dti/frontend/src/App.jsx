// frontend/src/App.js

import { useState, useEffect } from 'react';
import './App.css'; // Vamos usar um pouco de CSS depois
import MetricsDashboard from './components/MetricsDashboard.jsx';

function App() {
  // 'drones' é uma variável de estado que guardará nossa lista de drones
  const [drones, setDrones] = useState([]);

  // 'useEffect' é usado para executar código quando o componente é montado
  useEffect(() => {
    // Função para buscar os dados da API
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3001/drones/status');
        const data = await response.json();
        setDrones(data); // Atualiza nosso estado com os dados recebidos
      } catch (error) {
        console.error("Erro ao buscar dados da API:", error);
      }
    };

    fetchData(); // Busca os dados na primeira vez que o componente carrega

    // Configura um intervalo para atualizar os dados a cada 3 segundos
    const intervalId = setInterval(fetchData, 3000);

    // Limpa o intervalo quando o componente é desmontado (boa prática)
    return () => clearInterval(intervalId);
  }, []); // O array vazio [] garante que o useEffect rode apenas uma vez na montagem

  return (
    <div className="App">
      <header className="App-header">
        <h1>Dashboard de Drones</h1>
      </header>
      <MetricsDashboard /> {/* <-- ADICIONE AQUI */}
      <main className="dashboard">
        {drones.map(drone => (
          <div key={drone.id} className="drone-card">
            <h2>Drone ID: {drone.id}</h2>
            <p>Status: <span className={`status status-${drone.status.toLowerCase()}`}>{drone.status}</span></p>
            <p>Bateria: {drone.battery.toFixed(2)}%</p>
            <p>Localização: (X: {drone.location.x.toFixed(2)}, Y: {drone.location.y.toFixed(2)})</p>
            <p>Pacotes: {drone.packages.length}</p>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;