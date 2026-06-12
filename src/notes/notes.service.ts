import { Injectable, NotFoundException } from '@nestjs/common';

type Note = {
  id: number;
  customerId: number;
  vehicleId?: number;
  text: string;
};

@Injectable()
export class NotesService {
  private notes: Note[] = [
    { id: 1, customerId: 1, vehicleId: 1, text: 'Customer prefers morning appointments.' },
  ];

  private nextId = 2;

  findAll() {
    return this.notes;
  }

  findOne(id: number) {
    const note = this.notes.find((item) => item.id === id);

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    return note;
  }

  create(data: any) {
    const note = {
      id: this.nextId,
      customerId: Number(data.customerId),
      vehicleId: data.vehicleId === undefined ? undefined : Number(data.vehicleId),
      text: data.text,
    };

    this.nextId += 1;
    this.notes.push(note);

    return note;
  }

  update(id: number, data: any) {
    const note = this.findOne(id);

    note.customerId = Number(data.customerId);
    note.vehicleId = data.vehicleId === undefined ? undefined : Number(data.vehicleId);
    note.text = data.text;

    return note;
  }

  remove(id: number) {
    const note = this.findOne(id);
    this.notes = this.notes.filter((item) => item.id !== id);

    return note;
  }
}

