"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Article extends Model {
    static associate(models) {
      // define association here
    }
  }
  Article.init(
    {
      ArticleId: DataTypes.STRING,
      Title: DataTypes.STRING,
      Content: DataTypes.STRING,
      Thumbnail: DataTypes.STRING,
      deletedAt: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "Article",
    }
  );
  return Article;
};
