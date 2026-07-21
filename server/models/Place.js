const mongoose = require('mongoose')

const placeSchema = new mongoose.Schema({

  title: String,

  country: String,

  mood: String,

  image: String,

  map: String

})

module.exports = mongoose.model(
  'Place',
  placeSchema
)