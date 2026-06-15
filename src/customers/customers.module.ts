import { Module } from '@nestjs/common';
import { NotesModule } from '../notes/notes.module';
import { VehiclesModule } from '../vehicles/vehicles.module';
import { CustomersController, CustomersDetailsController } from './customers.controller';
import { CustomersService } from './customers.service';

@Module({
  imports: [VehiclesModule, NotesModule],
  controllers: [CustomersController, CustomersDetailsController],
  providers: [CustomersService],
})
export class CustomersModule {}
