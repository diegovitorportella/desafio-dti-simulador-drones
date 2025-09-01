// backend/src/models/Package.js
const { v4: uuidv4 } = require('uuid');

class Package {
  constructor({ customerLocation, weight, priority }) {
    this.id = uuidv4();
    this.customerLocation = customerLocation;
    this.weight = weight;
    this.priority = priority;
    this.status = 'Pending';
    this.assignedDroneId = null;
  }
}

module.exports = Package;