import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

type Vehicle = {
  id: number;
  customerId: number;
  brand: string;
  model: string;
  vin: string;
  registrationNumber: string;
  vehicleType: string;
  year: number;
  createdAt: string;
};

const brands = [
  'Volkswagen',
  'BMW',
  'Audi',
  'Mercedes-Benz',
  'Renault',
  'Peugeot',
  'Ford',
  'Toyota',
  'Hyundai',
  'Škoda',
];

const models = [
  'Golf',
  '320d',
  'A4',
  'C220',
  'Megane',
  '308',
  'Focus',
  'Corolla',
  'i30',
  'Octavia',
];

const vehicleTypes = [
  'Hatchback',
  'Sedan',
  'Combi',
  'SUV',
];

@Injectable()
export class VehiclesService {
  private vehicles: Vehicle[] = Array.from({ length: 100 }, (_, i) => {
    const id = i + 1;
    const index = i % brands.length;

    return {
      id,
      customerId: id,
      brand: brands[index],
      model: `${models[index]} ${id}`,
      vin: `VIN${String(id).padStart(14, '0')}`,
      registrationNumber: `MB-${String(id).padStart(3, '0')}`,
      vehicleType: vehicleTypes[i % vehicleTypes.length],
      year: 2010 + (i % 15),
      createdAt: `2026-04-${String((id % 28) + 1).padStart(2, '0')}T10:15:00.000Z`,
    };
  });

  private nextId = 101;

  findAll() {
    return this.vehicles;
  }

  search(query: string) {
    const value = (query || '').toLowerCase();

    return this.vehicles.filter((vehicle) => (
      vehicle.brand.toLowerCase().includes(value)
      || vehicle.model.toLowerCase().includes(value)
      || vehicle.vin.toLowerCase().includes(value)
      || vehicle.registrationNumber.toLowerCase().includes(value)
      || vehicle.vehicleType.toLowerCase().includes(value)
    ));
  }

  findOne(id: number) {
    this.checkId(id);

    const vehicle = this.vehicles.find((item) => item.id === id);

    if (!vehicle) {
      throw new NotFoundException('Vehicle not found');
    }

    return vehicle;
  }

  findByCustomerId(customerId: number) {
    return this.vehicles.filter((vehicle) => vehicle.customerId === customerId);
  }

  create(data: any) {
    const vehicle = {
      id: this.nextId,
      customerId: Number(data.customerId),
      brand: data.brand,
      model: data.model,
      vin: data.vin,
      registrationNumber: data.registrationNumber,
      vehicleType: data.vehicleType,
      year: Number(data.year),
      createdAt: data.createdAt,
    };

    this.nextId += 1;
    this.vehicles.push(vehicle);

    return vehicle;
  }

  update(id: number, data: any) {
    const vehicle = this.findOne(id);

    vehicle.customerId = Number(data.customerId);
    vehicle.brand = data.brand;
    vehicle.model = data.model;
    vehicle.vin = data.vin;
    vehicle.registrationNumber = data.registrationNumber;
    vehicle.vehicleType = data.vehicleType;
    vehicle.year = Number(data.year);
    vehicle.createdAt = data.createdAt;

    return vehicle;
  }

  remove(id: number) {
    const vehicle = this.findOne(id);
    this.vehicles = this.vehicles.filter((item) => item.id !== id);

    return vehicle;
  }

  private checkId(id: number) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException('ID must be a positive number');
    }
  }
}
