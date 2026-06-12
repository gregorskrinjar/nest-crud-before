import { Injectable, NotFoundException } from '@nestjs/common';

type Customer = {
  id: number;
  name: string;
  email: string;
  phone?: string;
};

@Injectable()
export class CustomersService {
  private customers: Customer[] = [
    { id: 1, name: 'John Smith', email: 'john.smith@example.com', phone: '+38640111222' },
  ];

  private nextId = 2;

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
      name: data.name,
      email: data.email,
      phone: data.phone,
    };

    this.nextId += 1;
    this.customers.push(customer);

    return customer;
  }

  update(id: number, data: any) {
    const customer = this.findOne(id);

    customer.name = data.name;
    customer.email = data.email;
    customer.phone = data.phone;

    return customer;
  }

  remove(id: number) {
    const customer = this.findOne(id);
    this.customers = this.customers.filter((item) => item.id !== id);

    return customer;
  }
}

