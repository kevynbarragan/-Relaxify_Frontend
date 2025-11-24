const express = require("express");
const Meditacion = require("../models/Meditacion");
const router = express.Router();

// Crear una meditación
router.post("/", async (req, res) => {
  try {
    const meditacion = await Meditacion.create(req.body);
    res.status(201).json(meditacion);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error al crear meditación" });
  }
});

// Leer todas
router.get("/", async (req, res) => {
  try {
    const meditaciones = await Meditacion.find();
    res.json(meditaciones);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener meditaciones" });
  }
});

// Leer una por ID
router.get("/:id", async (req, res) => {
  try {
    const meditacion = await Meditacion.findById(req.params.id);
    res.json(meditacion);
  } catch (error) {
    res.status(404).json({ error: "No encontrada" });
  }
});

// Actualizar
router.put("/:id", async (req, res) => {
  try {
    const meditacion = await Meditacion.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(meditacion);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar" });
  }
});

// Eliminar
router.delete("/:id", async (req, res) => {
  try {
    await Meditacion.findByIdAndDelete(req.params.id);
    res.json({ message: "Meditación eliminada" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar" });
  }
});

module.exports = router;
