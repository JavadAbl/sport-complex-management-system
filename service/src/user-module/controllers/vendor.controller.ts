import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { CreateVendorDto } from '../contracts/request/create-vendor.dto';
import { VendorService } from '../services/vendor.service';
import { VendorDto } from '../contracts/response/vendor.dto';

@Controller('Users/Vendors')
export class VendorController {
  constructor(private readonly vendorService: VendorService) {}

  @Get(':id')
  getById(@Param('id', ParseUUIDPipe) id: string): Promise<VendorDto> {
    return this.vendorService.getDtoById(VendorDto, id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() payload: CreateVendorDto): Promise<VendorDto> {
    return this.vendorService.createWithCheck(payload, 'name');
  }
}
