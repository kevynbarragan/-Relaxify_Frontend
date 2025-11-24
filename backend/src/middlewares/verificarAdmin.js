module.exports = function (req, res, next) {
  const { rol } = req.body.usuario || {};

  if (rol !== "admin") {
    return res.status(403).json({ message: "Acceso denegado: se requiere rol admin" });
  }

  next();
};
