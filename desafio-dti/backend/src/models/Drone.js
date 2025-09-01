// backend/src/models/Drone.js

class Drone {
  constructor(id, capacityKg, maxDistanceKm) {
    this.id = id;
    this.capacityKg = capacityKg;
    this.maxDistanceKm = maxDistanceKm;
    this.status = 'Idle';
    this.location = { x: 0, y: 0 };
    this.packages = [];
    this.battery = 100.0;
    this.currentTripDistance = 0;
    
    // NOVAS PROPRIEDADES
    this.speed = 10; // km por "tick" da simulação
    this.destination = null; // Coordenadas para onde o drone está indo
  }
}

module.exports = Drone;