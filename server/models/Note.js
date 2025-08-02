const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  title: String,
  content: String,
  bgColor: String,
  category: String,
  imageURL: String,
});

module.exports = mongoose.model('Note', noteSchema);
