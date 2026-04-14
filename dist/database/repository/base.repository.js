"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseRepostitory = void 0;
class DatabaseRepostitory {
    model;
    constructor(model) {
        this.model = model;
        this.model = model;
    }
    create(data) {
        return this.model.create(data);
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
}
exports.DatabaseRepostitory = DatabaseRepostitory;
