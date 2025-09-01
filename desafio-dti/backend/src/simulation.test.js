// backend/src/simulation.test.js

const { runSimulationTick, calculateDistance } = require('./simulation');
const Drone = require('./models/Drone');
const Package = require('./models/Package');

// 'describe' agrupa testes relacionados
describe('Simulador de Drones - Lógica Central', () => {

  // 'it' ou 'test' define um caso de teste específico
  it('deve calcular a distância corretamente (teorema de Pitágoras)', () => {
    const point1 = { x: 0, y: 0 };
    const point2 = { x: 3, y: 4 };
    // 'expect' é a asserção. O que esperamos que aconteça.
    expect(calculateDistance(point1, point2)).toBe(5);
  });

  it('deve alocar um pacote pendente a um drone ocioso e compatível', () => {
    // 1. Cenário do Teste
    const drones = [new Drone('TestDrone', 10, 100)]; // Drone com 10kg de capacidade
    const packages = [new Package({
      customerLocation: { x: 10, y: 10 },
      weight: 5, // Pacote de 5kg
      priority: 'alta'
    })];

    // 2. Executa a Lógica
    runSimulationTick(drones, packages);

    // 3. Verifica o Resultado
    // Linha 31
    expect(drones[0].status).toBe('Em voo'); // O status do drone mudou para Em voo?
    expect(packages[0].status).toBe('Assigned'); // O status do pacote mudou?
    expect(drones[0].packages[0]).toBe(packages[0]); // O pacote está "dentro" do drone?
  });

  it('NÃO deve alocar um pacote a um drone que não tem capacidade de peso', () => {
    // 1. Cenário
    const drones = [new Drone('LightDrone', 3, 100)]; // Drone só aguenta 3kg
    const packages = [new Package({
      customerLocation: { x: 10, y: 10 },
      weight: 5, // Pacote tem 5kg
      priority: 'alta'
    })];

    // 2. Execução
    runSimulationTick(drones, packages);

    // 3. Verificação
    // Esperamos que nada tenha mudado
    expect(drones[0].status).toBe('Idle');
    expect(packages[0].status).toBe('Pending');
  });

});