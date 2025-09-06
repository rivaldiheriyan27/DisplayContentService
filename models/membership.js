"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Membership extends Model {
    static associate(models) {
      Membership.hasMany(models.User, { foreignKey: "MembershipId" });
    }
  }
  Membership.init(
    {
      MembershipId: DataTypes.STRING,
      Name: DataTypes.STRING,
      ArticleLimit: DataTypes.INTEGER,
      VideLimit: DataTypes.INTEGER,
      deletedAt: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "Membership",
    }
  );
  return Membership;
};
