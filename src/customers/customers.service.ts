import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { NotesService } from '../notes/notes.service';
import { VehiclesService } from '../vehicles/vehicles.service';

type Customer = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
};

@Injectable()
export class CustomersService {
  constructor(
    private readonly vehiclesService: VehiclesService,
    private readonly notesService: NotesService,
  ) {}

  private customers: Customer[] = Array.from({ length: 100 }, (_, i) => {
    const id = i + 1;

    return {
      id,
      firstName: `Ime${id}`,
      lastName: `Priimek${id}`,
      email: `uporabnik${id}@example.com`,
      createdAt: `2026-04-${String((id % 28) + 1).padStart(2, '0')}T10:00:00.000Z`,
    };
  });

  private nextId = 101;

  findAll() {
    return this.customers;
  }

  search(query: string) {
    const value = (query || '').toLowerCase();

    return this.customers.filter((customer) => (
      customer.firstName.toLowerCase().includes(value)
      || customer.lastName.toLowerCase().includes(value)
      || customer.email.toLowerCase().includes(value)
    ));
  }

  sortByDate() {
    return [...this.customers].sort((a, b) => (
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    ));
  }

  filterByMonth(month: number, year: number) {
    if (!Number.isInteger(month) || !Number.isInteger(year) || month < 1 || month > 12) {
      throw new BadRequestException('Month and year must be valid numbers');
    }

    return this.customers.filter((customer) => {
      const createdAt = new Date(customer.createdAt);

      return createdAt.getMonth() + 1 === month && createdAt.getFullYear() === year;
    });
  }

  findOne(id: number) {
    this.checkId(id);

    const customer = this.customers.find((item) => item.id === id);

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
  }

  findAllWithDetails() {
    return this.customers.map((customer) => ({
      ...customer,
      vehicles: this.vehiclesService.findByCustomerId(customer.id),
      notes: this.notesService.findByCustomerId(customer.id),
    }));
  }

  findOneWithDetails(id: number) {
    const customer = this.findOne(id);

    return {
      ...customer,
      vehicles: this.vehiclesService.findByCustomerId(customer.id),
      notes: this.notesService.findByCustomerId(customer.id),
    };
  }

  findNotes(id: number) {
    const customer = this.findOne(id);

    return this.notesService.findByCustomerId(customer.id);
  }

  create(data: any) {
    const customer = {
      id: this.nextId,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      createdAt: data.createdAt,
    };

    this.nextId += 1;
    this.customers.push(customer);

    return customer;
  }

  update(id: number, data: any) {
    const customer = this.findOne(id);

    customer.firstName = data.firstName;
    customer.lastName = data.lastName;
    customer.email = data.email;
    customer.createdAt = data.createdAt;

    return customer;
  }

  remove(id: number) {
    const customer = this.findOne(id);
    this.customers = this.customers.filter((item) => item.id !== id);

    return customer;
  }

  private checkId(id: number) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException('ID must be a positive number');
    }
  }
}
