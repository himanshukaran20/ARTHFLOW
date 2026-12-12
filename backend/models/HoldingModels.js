const { model } = require("mongoose");
const { HoldingSchema } = require("../schema/HoldingSchema"); // keep your existing schema import path

const HoldingModels = model("holding", HoldingSchema);

module.exports = { HoldingModels };
