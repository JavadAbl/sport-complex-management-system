import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from './entity/customer.entity';
import { CustomerService } from './services/customer.service';
import { CustomerController } from './controllers/customer.controller';
import { Vendor } from './entity/vendor.entity';
import { VendorController } from './controllers/vendor.controller';
import { VendorService } from './services/vendor.service';

@Module({
  imports: [TypeOrmModule.forFeature([Customer, Vendor])],
  controllers: [CustomerController, VendorController],
  providers: [CustomerService, VendorService],
  exports: [],
})
export class UserModule {}
