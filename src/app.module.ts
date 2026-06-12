import { Module } from '@nestjs/common';
import { CustomersModule } from './customers/customers.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import { NotesModule } from './notes/notes.module';

@Module({
  imports: [CustomersModule, VehiclesModule, NotesModule],
})
export class AppModule {}

