const mongoose = require("mongoose");

const meditacionSchema = new mongoose.Schema({
  titulo: String,
  descripcion: String,
  imagenUrl: String,
  audioUrl: String,
});

module.exports = mongoose.model("Meditacion", meditacionSchema);
