// backend/src/index.js

// 1. Importações
const express = require('express');
const cors = require('cors');
const Drone = require('./models/Drone');
const Package = require('./models/Package');
const { runSimulationTick } = require('./simulation');

// 2. Funções Auxiliares
// (A função calculateDistance foi movida para simulation.js)


// 3. Inicialização do Express
const app = express();
const PORT = 3001;

// 4. "Banco de Dados" em Memória
const drones = [];
const packages = [];

// Inicializando a simulação com uma frota de drones
drones.push(new Drone('D001', 10, 50));
drones.push(new Drone('D002', 5, 20));
drones.push(new Drone('D003', 15, 100));

// 5. Middlewares
app.use(cors());
app.use(express.json());

// 6. Rotas / Endpoints da API
app.get('/', (req, res) => res.send('Servidor do Simulador de Drones está no ar!'));

app.get('/drones/status', (req, res) => res.json(drones));

app.post('/pedidos', (req, res) => {
  const { customerLocation, weight, priority } = req.body;
  if (!customerLocation || !weight || !priority) {
    return res.status(400).json({ message: 'Dados do pedido incompletos.' });
  }
  const newPackage = new Package({ customerLocation, weight, priority });
  packages.push(newPackage);
  res.status(201).json(newPackage);
});

// NOVO ENDPOINT DE MÉTRICAS
app.get('/metrics', (req, res) => {
  // Filtra todos os pacotes para encontrar os que foram entregues
  const deliveredCount = packages.filter(p => p.status === 'Delivered').length;

  // Retorna os dados em um objeto JSON
  res.json({
    deliveredCount: deliveredCount,
  });
});


// 7. Motor da Simulação
setInterval(() => {
  runSimulationTick(drones, packages);
}, 5000);


// 8. Inicia o Servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});