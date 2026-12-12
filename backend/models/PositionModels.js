const { model } = require("mongoose");
const { PositionSchema } = require("../schema/PositionSchema");

const PositionModels = model("position", PositionSchema);

module.exports = { PositionModels };
