import {
  _QueryFilter,
  HydratedDocument,
  Model,
  PopulateOptions,
  QueryFilter,
  QueryOptions,
  UpdateQuery,
} from "mongoose";
import { IUser } from "../../common/interfaces";

export class DatabaseRepostitory<TRawDocs> {
  constructor(private model: Model<TRawDocs>) {
    this.model = model;
  }
  async create(data: Partial<TRawDocs>): Promise<HydratedDocument<TRawDocs>> {
    console.log(data);

    return await this.model.create(data);
  }
  find(
    filter: _QueryFilter<TRawDocs>,
    select?: string | Record<string, 0 | 1>,
    populate?: PopulateOptions | PopulateOptions[],
    options?: QueryOptions
  ) {
    let docs = this.model.find(filter, options);
    if (select) {
      docs = docs.select(select);
    }
    if (populate) {
      docs = docs.populate(populate);
    }
    return docs;
  }
  findOne(
    filter: Partial<TRawDocs>,
    select?: string | Record<string, 0 | 1>,
    populate?: PopulateOptions | PopulateOptions[],
  ) {
    let docs = this.model.findOne(filter);
    if (select) {
      docs = docs.select(select);
    }
    if (populate) {
      docs = docs.populate(populate);
    }
    return docs;
  }
  findById(
    id: string,
    select?: string | Record<string, 0 | 1>,
    populate?: PopulateOptions | PopulateOptions[],
  ) {
    let query = this.model.findById(id);
    if (select) query = query.select(select);
    if (populate) query = query.populate(populate);
    return query;
  }
  findOneAndUpdate(
    filter: QueryFilter<TRawDocs>,
    update: UpdateQuery<TRawDocs>,
    options?: QueryOptions,
    select?: string | Record<string, 0 | 1>,
    populate?: PopulateOptions | PopulateOptions[],
  ) {
    let query = this.model.findByIdAndUpdate(filter, update, {
      returnDocument: "after",
      ...options,
    });

    return query;
  }
}
