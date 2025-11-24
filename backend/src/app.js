const express = require("express");
const nodemailer = require("nodemailer");
const crypto = require("crypto");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./database/db");
const bcrypt = require("bcryptjs");
const Usuario = require("./models/Usuario");
const meditacionesRoutes = require("./routes/meditaciones");
const usuariosRoutes = require("./routes/usuarios");

// ===============================
// CONFIG & DB
// ===============================
dotenv.config();
connectDB();

// ===============================
// CREAR APP DESPUÉS DE DB
// ===============================
const app = express();
const port = process.env.PORT || 3001;

// ===============================
// MIDDLEWARES
// ===============================
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

// ===============================
// RUTAS
// ===============================
app.use("/meditaciones", meditacionesRoutes);
app.use("/usuarios", usuariosRoutes);

// ===============================
// TRANSPORTER PARA GMAIL
// ===============================
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

// ======================================================
// REGISTRO CON CÓDIGO
// ======================================================
app.post("/registro", async (req, res) => {
  try {
    const { nombre, correo, contrasena } = req.body;

    const existe = await Usuario.findOne({ correo });
    if (existe)
      return res.status(400).json({ message: "El correo ya está registrado" });

    const codigoVerificacion = crypto.randomBytes(3).toString("hex");
    const hashedPass = await bcrypt.hash(contrasena, 10);

    await Usuario.create({
      nombre,
      correo,
      contrasena: hashedPass,
      codigoVerificacion,
      rol: "usuario",
    });

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: correo,
      subject: "Verificación de cuenta - Relaxify",
      text: `Tu código de verificación es: ${codigoVerificacion}`,
    });

    res.status(200).json({ message: "Código enviado al correo" });
  } catch (error) {
    console.log("❌ ERROR REGISTRO:", error);
    res.status(500).json({ message: "Error interno" });
  }
});

// ======================================================
// VERIFICAR CÓDIGO
// ======================================================
app.post("/verificar", async (req, res) => {
  try {
    const { correo, codigo } = req.body;
    const usuario = await Usuario.findOne({ correo });

    if (!usuario)
      return res.status(404).json({ message: "Usuario no encontrado" });

    if (usuario.codigoVerificacion !== codigo)
      return res.status(400).json({ message: "Código incorrecto" });

    usuario.verificado = true;
    await usuario.save();

    res.status(200).json({ message: "Cuenta verificada" });
  } catch (error) {
    console.log("❌ ERROR VERIFICAR:", error);
    res.status(500).json({ message: "Error interno" });
  }
});

// ======================================================
// LOGIN
// ======================================================
app.post("/login", async (req, res) => {
  try {
    const { correo, contrasena } = req.body;

    const usuario = await Usuario.findOne({ correo });
    if (!usuario)
      return res.status(400).json({ message: "Credenciales incorrectas" });

    if (!usuario.verificado)
      return res.status(403).json({ message: "Tu cuenta no está verificada" });

    const passCorrecta = await bcrypt.compare(contrasena, usuario.contrasena);
    if (!passCorrecta)
      return res.status(400).json({ message: "Credenciales incorrectas" });

    res.status(200).json({
      message: "Inicio de sesión exitoso",
      usuario: {
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol,
        _id: usuario._id,
      },
    });
  } catch (error) {
    console.log("❌ ERROR LOGIN:", error);
    res.status(500).json({ message: "Error interno" });
  }
});

// ======================================================
// SERVIDOR
// ======================================================
app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});
