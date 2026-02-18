const mongoose = require("mongoose");
const schema = mongoose.Schema({
  title: String,
  content: String,
  img_url: String,
  category: String, // Ensure category is here too as per frontend
});

const BlogModel = mongoose.model("blog", schema);
module.exports = BlogModel;