import { Body, Controller, HttpCode, HttpStatus, Param, Query } from '@nestjs/common';
import { GetManyQuery } from 'src/common/contract/request/get-many-query';
import { FactorService } from '../services/factor.service';
import { FactorDto } from '../contracts/response/factor.dto';
import { CreateFactorDto } from '../contracts/request/create-factor.dto';
import { GetManyReply } from 'src/common/contract/reply/get-many-reply';

@Controller()
export class FactorController {
  constructor(private readonly service: FactorService) {}

  getById(@Param('id') id: number): Promise<FactorDto> {
    return this.service.getDtoById(FactorDto, id);
  }

  getMany(@Query() query: GetManyQuery): Promise<GetManyReply<FactorDto>> {
    return this.service.getDtoMany(FactorDto, query);
  }

  @HttpCode(HttpStatus.CREATED)
  create(@Body() payload: CreateFactorDto): Promise<FactorDto> {
    return this.service.createFactor(payload);
  }
}
