const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class Restaurant extends Model {}
  Restaurant.init({}, { sequelize });
  return Restaurant;
};
