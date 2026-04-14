"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProviderEnum = exports.RoleEnum = exports.GendreEnum = void 0;
var GendreEnum;
(function (GendreEnum) {
    GendreEnum[GendreEnum["Male"] = 0] = "Male";
    GendreEnum[GendreEnum["Female"] = 1] = "Female";
})(GendreEnum || (exports.GendreEnum = GendreEnum = {}));
var RoleEnum;
(function (RoleEnum) {
    RoleEnum[RoleEnum["admin"] = 0] = "admin";
    RoleEnum[RoleEnum["user"] = 1] = "user";
})(RoleEnum || (exports.RoleEnum = RoleEnum = {}));
var ProviderEnum;
(function (ProviderEnum) {
    ProviderEnum[ProviderEnum["System"] = 0] = "System";
    ProviderEnum[ProviderEnum["Google"] = 1] = "Google";
})(ProviderEnum || (exports.ProviderEnum = ProviderEnum = {}));
