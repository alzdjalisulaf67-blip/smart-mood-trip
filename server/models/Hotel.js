const mongoose = require('mongoose')

const hotelSchema = new mongoose.Schema({

  hotelName: String,

  country: String,

  nearPlace: String,

  rating: String,

  distance: String,

  price: String,

  image: String,

  map: String

})

module.exports = mongoose.model(
  'Hotel',
  hotelSchema
)