import { Injectable, NotFoundException } from '@nestjs/common';

type Note = {
  id: number;
  customerId: number;
  content: string;
  createdAt: string;
  updatedAt: string;
};

@Injectable()
export class NotesService {
  private notes: Note[] = [
    {
      id: 1,
      customerId: 1,
      content: 'Customer reported unusual engine noise.',
      createdAt: '2026-04-20T11:00:00.000Z',
      updatedAt: '2026-04-20T11:00:00.000Z',
    },
    {
      id: 2,
      customerId: 2,
      content: 'Regular maintenance scheduled for next month.',
      createdAt: '2026-04-21T10:00:00.000Z',
      updatedAt: '2026-04-21T10:00:00.000Z',
    },
  ];

  private nextId = 3;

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
      content: data.content,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    };

    this.nextId += 1;
    this.notes.push(note);

    return note;
  }

  update(id: number, data: any) {
    const note = this.findOne(id);

    note.customerId = Number(data.customerId);
    note.content = data.content;
    note.createdAt = data.createdAt;
    note.updatedAt = data.updatedAt;

    return note;
  }

  remove(id: number) {
    const note = this.findOne(id);
    this.notes = this.notes.filter((item) => item.id !== id);

    return note;
  }
}
