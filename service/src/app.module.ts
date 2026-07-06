import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { appConfig, configValidationSchema, isDev } from './common/config/app.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppConfig, ConfigType } from './common/config/config.type';
import { ProductModule } from './product-module/product.module';
import { SaleModule } from './sale-module/sale.module';
import { UserModule } from './user-module/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
      validationSchema: configValidationSchema,
      validationOptions: {
        allowUnknown: true, // Allows variables not defined in schema
        abortEarly: true, // Stops validation on the first error
      },
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService<ConfigType>) => ({
        type: 'postgres',
        url: configService.getOrThrow<AppConfig>('app').DATABASE_URL,
        database: configService.getOrThrow<AppConfig>('app').DATABASE_NAME,
        autoLoadEntities: true,
        logging: true,
        synchronize: isDev,
      }),
    }),

    UserModule,
    ProductModule,
    SaleModule,
  ],
  providers: [],
})
export class AppModule {}
