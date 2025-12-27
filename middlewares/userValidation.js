//Validador generico
const {
  isString,
  isEmail,
  minLength,
  maxLength,
  emailExists,
} = require("./validation");

let userValidation = function (req, res, next) {
  // Validar que el nombre sea un string
  if (!isString(req.body.name)) {
    return res.status(400).json({ error: "Nombre inválido" });
  }

  // Validar formato de email
  if (!isEmail(req.body.email)) {
    return res.status(400).json({ error: "Email inválido" });
  }

  // Validar que el email no exista ya
  if (emailExists(req.body.email, ["test@test.com"])) {
    return res.status(400).json({ error: "El email ya existe" });
  }

  // Validar longitud mínima de contraseña
  if (!minLength(req.body.password, 6)) {
    return res
      .status(400)
      .json({ error: "La contraseña debe tener al menos 6 caracteres" });
  }

  // Validar longitud máxima de contraseña
  if (!maxLength(req.body.password, 20)) {
    return res
      .status(400)
      .json({ error: "La contraseña debe tener como máximo 20 caracteres" });
  }

  // Si todas las validaciones pasan, continuar
  return next();
};

module.exports = userValidation;
