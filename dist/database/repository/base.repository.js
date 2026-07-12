"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseRepostitory = void 0;
class DatabaseRepostitory {
    model;
    constructor(model) {
        this.model = model;
        this.model = model;
    }
    async create(data) {
        console.log(data);
        return await this.model.create(data);
    }
    find(filter, select, populate, options) {
        let docs = this.model.find(filter, options);
        if (select) {
            docs = docs.select(select);
        }
        if (populate) {
            docs = docs.populate(populate);
        }
        return docs;
    }
    findOne(filter, select, populate) {
        let docs = this.model.findOne(filter);
        if (select) {
            docs = docs.select(select);
        }
        if (populate) {
            docs = docs.populate(populate);
        }
        return docs;
    }
    findById(id, select, populate) {
        let query = this.model.findById(id);
        if (select)
            query = query.select(select);
        if (populate)
            query = query.populate(populate);
        return query;
    }
    findOneAndUpdate(filter, update, options, select, populate) {
        let query = this.model.findByIdAndUpdate(filter, update, {
            returnDocument: "after",
            ...options,
        });
        return query;
    }
}
exports.DatabaseRepostitory = DatabaseRepostitory;
