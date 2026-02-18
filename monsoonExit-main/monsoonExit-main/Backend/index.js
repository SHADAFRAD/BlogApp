const express = require("express");
const cors = require("cors");
require("./connection"); // Import connection.js
const BlogModel = require("./model"); // Import model.js

const app = express();
var PORT = 3001;
app.use(express.json());
app.use(cors());

// POST API to add a new blog
app.post("/add", async (req, res) => {
  try {
    await BlogModel(req.body).save();
    res.send({ message: "Data added successfully" });
  } catch (error) {
    console.log(error);
  }
});

// GET API to fetch all blogs
app.get("/get", async (req, res) => {
  try {
    let data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
  }
});

// DELETE API to remove a blog by ID
app.delete("/remove/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.send({ message: "Data deleted successfully" });
  } catch (error) {
    console.log(error);
  }
});

// PUT API to update a blog by ID
app.put("/edit/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndUpdate(req.params.id, req.body);
    res.send({ message: "Data updated successfully" });
  } catch (error) {
    console.log(error);
  }
});

app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});