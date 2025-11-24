const mongoose = require("mongoose");

const UsuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true },
  contrasena: { type: String, required: true },

  bio: { type: String, default: "" },
  foto: { type: String, default: "" },

  codigoVerificacion: { type: String },
  verificado: { type: Boolean, default: false },

  rol: { type: String, default: "user" },

  fechaActualizacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Usuario", UsuarioSchema);
