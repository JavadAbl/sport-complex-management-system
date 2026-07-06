import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { CreateCustomerDto } from '../contracts/request/create-customer.dto';
import { CustomerService } from '../services/customer.service';
import { CustomerDto } from '../contracts/response/customer.dto';

@Controller('Users/Customers')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Get(':id')
  getById(@Param('id', ParseUUIDPipe) id: string): Promise<CustomerDto> {
    return this.customerService.getDtoById(CustomerDto, id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createCustomer(@Body() payload: CreateCustomerDto): Promise<CustomerDto> {
    return this.customerService.createWithCheck(payload, 'mobile');
  }
}
