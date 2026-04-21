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
    findOneAndUpdate(filter, update, options, select, populate) {
        let query = this.model.findByIdAndUpdate(filter, update, {
            new: true,
            ...options,
        });
        return query;
    }
}
exports.DatabaseRepostitory = DatabaseRepostitory;
