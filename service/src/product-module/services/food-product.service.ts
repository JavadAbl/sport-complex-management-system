import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/service/base.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FoodProduct } from '../entity/food-product.entity';
import { CreateFoodProductDto } from '../contracts/request/create-food-product.dto';
import { FoodProductDto } from '../contracts/reply/food-product.dto';
import { StoredFile } from 'src/common/interceptors/fastify-file-upload.interceptor';
import { FoodImage } from '../entity/food-image.entity';
import path from 'path';
import { mkdir, writeFile } from 'fs/promises';
import { randomUUID } from 'crypto';
import { plainToClass } from 'class-transformer';

@Injectable()
export class FoodProductService extends BaseService<FoodProduct> {
  constructor(@InjectRepository(FoodProduct) rep: Repository<FoodProduct>) {
    super(rep, FoodProduct.name);
  }

  async createFood(payload: CreateFoodProductDto, images: StoredFile[]): Promise<FoodProductDto> {
    // Ensure upload directory exists
    const uploadDir = path.join(process.cwd(), 'uploads', 'products', 'foods');
    await mkdir(uploadDir, { recursive: true });

    // Save image files to disk and collect paths
    const foodImages: FoodImage[] = [];
    for (const file of images) {
      const ext = path.extname(file.originalname).toLowerCase();
      const filename = `${randomUUID()}${ext}`; // e.g., "a1b2c3d4.jpg"
      const filePath = path.join(uploadDir, filename);
      const publicPath = `uploads/products/foods/${filename}`; // relative path to store in DB

      // Write buffer to disk
      await writeFile(filePath, file.buffer);

      // Create FoodImage instance (not saved yet)
      const foodImage = new FoodImage();
      foodImage.src = publicPath; // or full URL if needed
      foodImages.push(foodImage);
    }

    // Create and save food product
    const foodProduct = this.rep.create({
      ...payload,
      images: foodImages, // TypeORM will handle cascade insert if configured
    });

    // Save everything (product + images) in one transaction
    const savedProduct = await this.rep.save(foodProduct);

    // Return DTO (you may need to map it)
    return plainToClass(FoodProductDto, savedProduct);
  }
}
