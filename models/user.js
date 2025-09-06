"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.belongsTo(models.Membership, { foreignKey: "MembershipId" });
      User.hasMany(models.UserContentAccess, { foreignKey: "UserId" });
    }
  }
  User.init(
    {
      UserId: DataTypes.STRING,
      Name: DataTypes.STRING,
      Email: DataTypes.STRING,
      Password: DataTypes.STRING,
      oauthProvider: DataTypes.STRING,
      oauthid: DataTypes.STRING,
      MembershipId: DataTypes.STRING,
      deletedAt: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "User",
    }
  );
  return User;
};
