import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { CustomersService } from './customers.service';

@Controller()
export class CustomersDetailsController {
  constructor(private readonly customersService: CustomersService) {}

  @Get('customers-with-details')
  findAllWithDetails() {
    return this.customersService.findAllWithDetails();
  }
}

@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get()
  findAll() {
    return this.customersService.findAll();
  }

  @Get('search')
  search(@Query('query') query: string) {
    return this.customersService.search(query);
  }

  @Get('sort/by-date')
  sortByDate() {
    return this.customersService.sortByDate();
  }

  @Get('filter/by-month')
  filterByMonth(@Query('month') month: string, @Query('year') year: string) {
    return this.customersService.filterByMonth(Number(month), Number(year));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.customersService.findOne(Number(id));
  }

  @Get(':id/details')
  findOneWithDetails(@Param('id') id: string) {
    return this.customersService.findOneWithDetails(Number(id));
  }

  @Get(':id/notes')
  findNotes(@Param('id') id: string) {
    return this.customersService.findNotes(Number(id));
  }

  @Post()
  create(@Body() body: any) {
    return this.customersService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.customersService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.customersService.remove(Number(id));
  }
}
