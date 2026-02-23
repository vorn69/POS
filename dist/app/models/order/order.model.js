"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
const typeorm_1 = require("typeorm");
const user_model_1 = require("../user/user.model");
const order_details_model_1 = require("./order_details.model");
const notification_model_1 = require("../notification/notification.model");
let Order = class Order {
    id;
    cashierId;
    receiptNumber;
    totalPrice;
    orderedAt;
    platform;
    createdAt;
    updatedAt;
    cashier;
    details;
    notifications;
};
exports.Order = Order;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Order.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'cashier_id' }),
    __metadata("design:type", Number)
], Order.prototype, "cashierId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'receipt_number', type: 'varchar', length: 100, unique: true }),
    __metadata("design:type", String)
], Order.prototype, "receiptNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_price', type: 'decimal', precision: 12, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], Order.prototype, "totalPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ordered_at', type: 'date', nullable: true, default: () => 'CURRENT_DATE' }),
    __metadata("design:type", Date)
], Order.prototype, "orderedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, default: 'Web' }),
    __metadata("design:type", String)
], Order.prototype, "platform", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Order.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Order.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_model_1.User, (user) => user.orders, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'cashier_id' }),
    __metadata("design:type", user_model_1.User)
], Order.prototype, "cashier", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => order_details_model_1.OrderDetails, (orderDetails) => orderDetails.order),
    __metadata("design:type", Array)
], Order.prototype, "details", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => notification_model_1.Notification, (notification) => notification.order),
    __metadata("design:type", Array)
], Order.prototype, "notifications", void 0);
exports.Order = Order = __decorate([
    (0, typeorm_1.Entity)('order')
], Order);
//# sourceMappingURL=order.model.js.map