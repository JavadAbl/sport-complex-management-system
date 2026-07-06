import { ConflictException, NotFoundException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import {
  DeepPartial,
  FindManyOptions,
  FindOneOptions,
  FindOptionsWhere,
  ObjectLiteral,
  Repository,
  UpdateResult,
} from 'typeorm';
import { mapQueryToFindOptions } from '../utils/typeorm.utils';
import { GetManyReply } from '../contract/reply/get-many-reply';
import { GetManyQuery } from '../contract/request/get-many-query';

interface AppEntity extends ObjectLiteral {
  id: string;
}

type ClassType<D> = new (...args: any[]) => D;

export class BaseService<T extends AppEntity> {
  constructor(
    protected readonly rep: Repository<T>,
    private entityName,
  ) {}

  get repository() {
    return this.rep;
  }

  async getById(id: number | string, extraOptions?: FindOneOptions<T>): Promise<T | null> {
    const entity = await this.rep.findOne({
      where: { id: id } as unknown as FindOptionsWhere<T>,
      ...extraOptions,
    });
    return entity;
  }

  async getBy(field: keyof T, value: any, extraOptions?: FindOneOptions<T>): Promise<T | null> {
    const entity = await this.rep.findOne({
      where: { [field]: value } as FindOptionsWhere<T>,
      ...extraOptions,
    });
    return entity;
  }

  async getMany(
    query: GetManyQuery = {},
    searchableFields?: (keyof T)[],
    extraOptions?: FindManyOptions<T>,
  ): Promise<T[]> {
    const params = mapQueryToFindOptions<T>(query, searchableFields);
    const entities = await this.rep.find({ ...params, ...extraOptions });
    return entities;
  }

  async findMany(predicate: { field: keyof T; value: any }[], query: GetManyQuery = {}): Promise<T[]> {
    const params = mapQueryToFindOptions<T>(query);
    const where: any = {};
    predicate.forEach((val) => {
      where[val.field] = val.value;
    });
    return this.rep.find({ ...params, where });
  }

  async findOne(predicate: { field: keyof T; value: any }[]): Promise<T | null> {
    const where: any = {};
    predicate.forEach((val) => {
      where[val.field] = val.value;
    });
    return this.rep.findOneBy(where);
  }

  /* async getDtoMany<D>(
    cls: ClassType<D>,
    query?: GetManyQuery,
    searchableFields?: (keyof T)[],
    extraOptions?: FindManyOptions<T>,
  ): Promise<D[]> {
    const entities = await this.getMany(query, searchableFields, extraOptions);
    return entities.map((val) => plainToInstance(cls, val, {}));
  } */

  async getDtoMany<D>(
    cls: ClassType<D>,
    query: GetManyQuery = {},
    searchableFields?: (keyof T)[],
    extraOptions?: FindManyOptions<T>,
  ): Promise<GetManyReply<D>> {
    const params = mapQueryToFindOptions<T>(query, searchableFields);
    const [entities, totalCount] = await this.rep.findAndCount({ ...params, ...extraOptions });
    const items = entities.map((val) => plainToInstance(cls, val, {}));
    return { totalCount, items };
  }

  async getDtoById<D>(cls: ClassType<D>, id: number | string, extraOptions?: FindManyOptions<T>): Promise<D> {
    const object = await this.getAndCheckExistsById(id, extraOptions);
    return plainToInstance(cls, object);
  }

  async getDtoBy<D>(
    cls: ClassType<D>,
    field: string,
    value: any,
    extraOptions?: FindManyOptions<T>,
  ): Promise<D> {
    const object = await this.getAndCheckExistsBy(field, value, extraOptions);
    return plainToInstance(cls, object);
  }

  async getAndCheckExistsById(id: number | string, extraOptions?: FindManyOptions<T>): Promise<T> {
    const entity = await this.getById(id, extraOptions);
    this.throwNotFoundIfFalsy(entity, id);
    return entity!;
  }

  async getAndCheckExistsBy(field: string, value: any, extraOptions?: FindManyOptions<T>): Promise<T> {
    const entity = await this.getBy(field, value, extraOptions);
    this.throwNotFoundIfFalsy(entity, value);
    return entity!;
  }

  async checkExistsById(id: number | string): Promise<boolean> {
    const result = await this.rep.existsBy({ id } as unknown as FindOptionsWhere<T>);
    this.throwNotFoundIfFalsy(result, id);
    return result;
  }

  async checkExistsBy(field: string, value: any): Promise<boolean> {
    const result = await this.rep.existsBy({ [field]: value } as FindOptionsWhere<T>);
    this.throwNotFoundIfFalsy(result, value);
    return result;
  }

  async checkConflictById(id: number | string): Promise<boolean> {
    const result = await this.rep.existsBy({ id } as unknown as FindOptionsWhere<T>);
    this.throwNotConflictIfExist(result, id);
    return result;
  }

  async checkConflictBy(field: string, value: any): Promise<boolean> {
    const result = await this.rep.existsBy({ [field]: value } as FindOptionsWhere<T>);
    this.throwNotConflictIfExist(result, value);
    return result;
  }

  //Mutations-----------------------------------------------------------------

  async updatePartial(id: number | string, fields: Partial<T>): Promise<UpdateResult> {
    return this.rep.update(id, fields);
  }

  async createWithCheck(payload: DeepPartial<T>, checkField: keyof DeepPartial<T>): Promise<T> {
    await this.checkConflictBy(checkField as string, payload[checkField]);
    let member = this.rep.create(payload);
    member = await this.rep.save(member);
    return member;
  }

  async create(payload: DeepPartial<T>): Promise<T> {
    let member = this.rep.create(payload);
    member = await this.rep.save(member);
    return member;
  }

  throwNotFoundIfFalsy(value: any, fieldValue: any) {
    if (!value) throw new NotFoundException(`${this.entityName} ${fieldValue} is not found`);
  }

  throwNotConflictIfExist(value: any, fieldValue: any) {
    if (value) throw new ConflictException(`${this.entityName} ${fieldValue} already exists`);
  }
}
