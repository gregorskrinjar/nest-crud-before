import { Injectable, NotFoundException } from '@nestjs/common';

type Vehicle = {
  id: number;
  customerId: number;
  make: string;
  model: string;
  year: number;
  licensePlate?: string;
};

@Injectable()
export class VehiclesService {
  private vehicles: Vehicle[] = [
    { id: 1, customerId: 1, make: 'Toyota', model: 'Corolla', year: 2020, licensePlate: 'LJ-AB-123' },
  ];

  private nextId = 2;

  findAll() {
    return this.vehicles;
  }

  findOne(id: number) {
    const vehicle = this.vehicles.find((item) => item.id === id);

    if (!vehicle) {
      throw new NotFoundException('Vehicle not found');
    }

    return vehicle;
  }

  create(data: any) {
    const vehicle = {
      id: this.nextId,
      customerId: Number(data.customerId),
      make: data.make,
      model: data.model,
      year: Number(data.year),
      licensePlate: data.licensePlate,
    };

    this.nextId += 1;
    this.vehicles.push(vehicle);

    return vehicle;
  }

  update(id: number, data: any) {
    const vehicle = this.findOne(id);

    vehicle.customerId = Number(data.customerId);
    vehicle.make = data.make;
    vehicle.model = data.model;
    vehicle.year = Number(data.year);
    vehicle.licensePlate = data.licensePlate;

    return vehicle;
  }

  remove(id: number) {
    const vehicle = this.findOne(id);
    this.vehicles = this.vehicles.filter((item) => item.id !== id);

    return vehicle;
  }
}

