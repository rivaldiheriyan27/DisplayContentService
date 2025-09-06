"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class UserContentAccess extends Model {
    static associate(models) {
      UserContentAccess.belongsTo(models.User, { foreignKey: "UserId" });
    }
  }
  UserContentAccess.init(
    {
      UserContentAccessId: DataTypes.STRING,
      UserId: DataTypes.STRING,
      ContentType: DataTypes.STRING,
      ContentId: DataTypes.STRING,
      deletedAt: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "UserContentAccess",
    }
  );
  return UserContentAccess;
};
