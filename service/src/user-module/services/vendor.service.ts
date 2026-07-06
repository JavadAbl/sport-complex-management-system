import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/service/base.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vendor } from '../entity/vendor.entity';

@Injectable()
export class VendorService extends BaseService<Vendor> {
  constructor(@InjectRepository(Vendor) rep: Repository<Vendor>) {
    super(rep, Vendor.name);
  }
}
