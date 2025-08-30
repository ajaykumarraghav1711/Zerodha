const { Schema } = require("mongoose");

const WatchListSchema = new Schema({
  name: String,
  price: Number,
  percent: String,
  down: Boolean,
  
});


     

module.exports = { WatchListSchema };