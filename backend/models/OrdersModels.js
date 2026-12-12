const { model } = require("mongoose");
const { OrdersSchema } = require("../schema/OrdersSchema");

const OrdersModels = model("order", OrdersSchema);

module.exports = { OrdersModels };
