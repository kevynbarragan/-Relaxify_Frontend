const express = require("express");
const router = express.Router();
const multer = require("multer");
const bcrypt = require("bcryptjs");
const Usuario = require("../models/Usuario");

const upload = multer({ storage: multer.memoryStorage() });

// =======================================
//  OBTENER PERFIL
// =======================================
router.get("/:id", async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id).select("-contrasena");
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener perfil" });
  }
});

// =======================================
//  ACTUALIZAR PERFIL
// =======================================
router.put("/actualizar/:id", upload.single("foto"), async (req, res) => {
  try {
    const { nombre, correo, bio, contraseña } = req.body;

    const cambios = {
      nombre,
      correo,
      bio,
      fechaActualizacion: new Date(),
    };

    // FOTO
    if (req.file) {
      cambios.foto = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    }

    // CONTRASEÑA
    if (contraseña) {
      cambios.contrasena = await bcrypt.hash(contraseña, 10);
    }

    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id,
      cambios,
      { new: true }
    ).select("-contrasena");

    res.json({
      exito: true,
      usuarioActualizado: usuario
    });

  } catch (error) {
    res.status(500).json({ exito: false, mensajeError: "Error al actualizar perfil" });
  }
});

// =======================================
//  ELIMINAR CUENTA
// =======================================
router.delete("/eliminar/:id", async (req, res) => {
  try {
    await Usuario.findByIdAndDelete(req.params.id);
    res.json({ exito: true });
  } catch (error) {
    res.json({ exito: false, mensajeError: "No se pudo eliminar la cuenta" });
  }
});

module.exports = router;
