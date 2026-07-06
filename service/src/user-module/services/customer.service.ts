import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/service/base.service';
import { Customer } from '../entity/customer.entity';
import { CreateCustomerDto } from '../contracts/request/create-customer.dto';
import { CustomerDto } from '../contracts/response/customer.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CustomerService extends BaseService<Customer> {
  constructor(@InjectRepository(Customer) rep: Repository<Customer>) {
    super(rep, Customer.name);
  }

  createCustomer(payload: CreateCustomerDto): Promise<CustomerDto> {
    return this.create(payload);
  }
}
