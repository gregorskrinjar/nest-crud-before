import { Injectable, NotFoundException } from '@nestjs/common';

type Customer = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
};

@Injectable()
export class CustomersService {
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

  findOne(id: number) {
    const customer = this.customers.find((item) => item.id === id);

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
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
}
