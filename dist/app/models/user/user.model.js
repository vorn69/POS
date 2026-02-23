"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const typeorm_1 = require("typeorm");
const bcrypt = __importStar(require("bcryptjs"));
const active_enum_1 = require("../../enums/active.enum");
const order_model_1 = require("../order/order.model");
const product_model_1 = require("../product/product.model");
const user_roles_model_1 = require("./user_roles.model");
const role_model_1 = require("./role.model");
const user_otps_model_1 = require("./user_otps.model");
const my_profile_model_1 = require("../my-profile/my_profile.model");
const notification_model_1 = require("../notification/notification.model");
const user_log_model_1 = require("./user_log.model");
const telegram_model_1 = require("./telegram.model");
let User = class User {
    id;
    avatar;
    name;
    email;
    phone;
    password;
    group;
    isActive;
    creatorId;
    updaterId;
    lastLogin;
    createdAt;
    updatedAt;
    deletedAt;
    creator;
    updater;
    createdUsers;
    updatedUsers;
    userRoles;
    orders;
    create_pos;
    otps;
    notifications;
    logs;
    telegram;
    profiles;
    roles;
    async hashPassword() {
        if (this.password && !this.password.startsWith('$2a$')) {
            const salt = await bcrypt.genSalt(10);
            this.password = await bcrypt.hash(this.password, salt);
        }
    }
};
exports.User = User;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], User.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 200, nullable: true, default: 'static/avatar.png' }),
    __metadata("design:type", String)
], User.prototype, "avatar", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], User.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 50, nullable: true }),
    __metadata("design:type", String)
], User.prototype, "group", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_active', type: 'integer', default: active_enum_1.Active.Active }),
    __metadata("design:type", Number)
], User.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'creator_id', type: 'integer', nullable: true }),
    __metadata("design:type", Number)
], User.prototype, "creatorId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'updater_id', type: 'integer', nullable: true }),
    __metadata("design:type", Number)
], User.prototype, "updaterId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_login', type: 'timestamp', nullable: true, default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], User.prototype, "lastLogin", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], User.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], User.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.DeleteDateColumn)({ name: 'deleted_at' }),
    __metadata("design:type", Date)
], User.prototype, "deletedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => User, (user) => user.createdUsers),
    (0, typeorm_1.JoinColumn)({ name: 'creator_id' }),
    __metadata("design:type", User)
], User.prototype, "creator", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => User, (user) => user.updatedUsers),
    (0, typeorm_1.JoinColumn)({ name: 'updater_id' }),
    __metadata("design:type", User)
], User.prototype, "updater", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => User, (user) => user.creator),
    __metadata("design:type", Array)
], User.prototype, "createdUsers", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => User, (user) => user.updater),
    __metadata("design:type", Array)
], User.prototype, "updatedUsers", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => user_roles_model_1.UserRoles, (userRole) => userRole.user),
    __metadata("design:type", Array)
], User.prototype, "userRoles", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => order_model_1.Order, (order) => order.cashier),
    __metadata("design:type", Array)
], User.prototype, "orders", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => product_model_1.Product, (product) => product.creator),
    __metadata("design:type", Array)
], User.prototype, "create_pos", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => user_otps_model_1.UserOTP, (otp) => otp.user),
    __metadata("design:type", Array)
], User.prototype, "otps", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => notification_model_1.Notification, (notification) => notification.user),
    __metadata("design:type", Array)
], User.prototype, "notifications", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => user_log_model_1.UserLog, (log) => log.user),
    __metadata("design:type", Array)
], User.prototype, "logs", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => telegram_model_1.Telegram, (telegram) => telegram.user),
    __metadata("design:type", telegram_model_1.Telegram)
], User.prototype, "telegram", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => my_profile_model_1.MyProfile, (profile) => profile.user),
    __metadata("design:type", Array)
], User.prototype, "profiles", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => role_model_1.Role, (role) => role.users),
    (0, typeorm_1.JoinTable)({
        name: 'user_roles_link',
        joinColumn: { name: 'user_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' }
    }),
    __metadata("design:type", Array)
], User.prototype, "roles", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    (0, typeorm_1.BeforeUpdate)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], User.prototype, "hashPassword", null);
exports.User = User = __decorate([
    (0, typeorm_1.Entity)('users')
], User);
//# sourceMappingURL=user.model.js.map