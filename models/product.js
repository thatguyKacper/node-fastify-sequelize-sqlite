import config from '../db/config.js'
const { Sequelize, db } = config

const Product = db.define(
  'Product',
  {
    name: {
      type: Sequelize.STRING,
      unique: true,
    },
    description: {
      type: Sequelize.STRING,
    },
    price: {
      type: Sequelize.INTEGER,
      defaultValue: 0,
    },
  },
  {}
)

Product.sync()

export default Product
