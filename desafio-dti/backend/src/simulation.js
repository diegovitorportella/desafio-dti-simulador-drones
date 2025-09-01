// backend/src/simulation.js

function calculateDistance(point1, point2) {
  const dx = point1.x - point2.x;
  const dy = point1.y - point2.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function runSimulationTick(drones, packages) {
  // A mesma lógica de antes, mas agora operando sobre os parâmetros
  const idleDrones = drones.filter(drone => drone.status === 'Idle');
  if (idleDrones.length > 0) {
    const pendingPackages = packages.filter(p => p.status === 'Pending');
    if (pendingPackages.length > 0) {
      const priorityMap = { 'alta': 1, 'media': 2, 'baixa': 3 };
      pendingPackages.sort((a, b) => priorityMap[a.priority] - priorityMap[b.priority]);

      for (const pkg of pendingPackages) {
        for (const drone of idleDrones) {
          const distanceToBase = calculateDistance({x:0, y:0}, pkg.customerLocation);
          const roundTripDistance = distanceToBase * 2;
          const batteryConsumptionRate = 0.5;
          const requiredBattery = roundTripDistance * batteryConsumptionRate;

          if (drone.status === 'Idle' && drone.capacityKg >= pkg.weight && drone.battery >= requiredBattery) {
            drone.status = 'Carregando';
            drone.packages.push(pkg);
            pkg.status = 'Assigned';
            pkg.assignedDroneId = drone.id;
            break;
          }
        }
      }
    }
  }

  const activeDrones = drones.filter(drone => drone.status !== 'Idle');
  for (const drone of activeDrones) {
    const batteryConsumptionRate = 0.5;
    switch (drone.status) {
        // ... (o switch case completo, exatamente como estava antes)
        case 'Carregando':
          drone.status = 'Em voo';
          drone.destination = drone.packages[0].customerLocation;
          break;

        case 'Em voo':
          const distanceToDestination = calculateDistance(drone.location, drone.destination);
          if (distanceToDestination <= drone.speed) {
            drone.location = drone.destination;
            drone.status = 'Entregando';
            drone.battery -= distanceToDestination * batteryConsumptionRate;
          } else {
            const ratio = drone.speed / distanceToDestination;
            drone.location.x += (drone.destination.x - drone.location.x) * ratio;
            drone.location.y += (drone.destination.y - drone.location.y) * ratio;
            drone.battery -= drone.speed * batteryConsumptionRate;
          }
          break;

        case 'Entregando':
          drone.packages[0].status = 'Delivered';
          drone.packages = [];
          drone.destination = { x: 0, y: 0 };
          drone.status = 'Retornando';
          break;

        case 'Retornando':
          const distanceToBase = calculateDistance(drone.location, drone.destination);
          if (distanceToBase <= drone.speed) {
            drone.location = { x: 0, y: 0 };
            drone.status = 'Idle';
            drone.battery -= distanceToBase * batteryConsumptionRate;
          } else {
            const ratio = drone.speed / distanceToBase;
            drone.location.x += (drone.destination.x - drone.location.x) * ratio;
            drone.location.y += (drone.destination.y - drone.location.y) * ratio;
            drone.battery -= drone.speed * batteryConsumptionRate;
          }
          if (drone.battery < 0) drone.battery = 0;
          break;
    }
  }
  // Não há 'return', pois a função modifica os objetos diretamente.
}

// Exporta a função para que outros arquivos (incluindo nossos testes) possam usá-la
module.exports = { runSimulationTick, calculateDistance };