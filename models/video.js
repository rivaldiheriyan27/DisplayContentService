"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Video extends Model {
    static associate(models) {}
  }
  Video.init(
    {
      VideoId: DataTypes.STRING,
      Title: DataTypes.STRING,
      Url: DataTypes.STRING,
      Description: DataTypes.STRING,
      deletedAt: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "Video",
    }
  );
  return Video;
};
