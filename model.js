require("dotenv").config();

// importar el model User
const { User } = require("./models/index");

console.log(User);

const bcryptjs = require("bcryptjs");

try {
  User.create({
    full_name: "Usuario de prueba",
    email: "usuarioDos@prueba.com",
    password: bcryptjs.hashSync("usuario12d33", 10),
  });
} catch (error) {
  console.error("Error en la operación:", error);
}
