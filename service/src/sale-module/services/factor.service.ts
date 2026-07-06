import { BadRequestException, Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/service/base.service';
import { InjectEntityManager, InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { Factor } from '../entity/factor.entity';
import { CreateFactorDto } from '../contracts/request/create-factor.dto';
import { FactorDto } from '../contracts/response/factor.dto';
import { ProductPrice } from '../entity/product-price.entity';
import { UserTypes } from 'src/user-module/enums/customer-types';
import { Customer } from 'src/user-module/entity/customer.entity';

@Injectable()
export class FactorService extends BaseService<Factor> {
  constructor(
    @InjectRepository(Factor) rep: Repository<Factor>,
    @InjectEntityManager() private readonly entityManager: EntityManager,
  ) {
    super(rep, Factor.name);
  }

  async createFactor(payload: CreateFactorDto): Promise<FactorDto> {
    const { customerId, customerType, items } = payload;

    switch (customerType) {
      case UserTypes.Customer:
        {
          const member = await this.entityManager.findOne(Customer, { where: { id: customerId } });
          this.throwNotFoundIfFalsy(member, customerId);
        }
        break;

      default:
        throw new BadRequestException('Invalid customerType');
    }

    for (const item of items) {
      const productPrice = await this.entityManager.findOne(ProductPrice, {
        where: { id: item.productPriceId },
      });
      this.throwNotFoundIfFalsy(productPrice, item.productPriceId);
    }

    return await this.create(payload);
  }
}
