const mysql2 = require("mysql2");

const connection = mysql2.createConnection({
  host: "localhost",
  port: 3306,
  user: "admin",
  password: "edison1451",
  database: "icaro_0235",
});

connection.connect((err) => {
  if (err) {
    console.error("Error al conectar a la base de datos:", err);
    return;
  }

  console.log("Conexión exitosa a la base de datos.");
});

try {
  //create users table if not exists
  connection.execute(
    `CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )`,
    (err, results) => {
      if (err) {
        console.error("Error al crear la tabla users:", err);
      } else {
        console.log("Tabla users creada o ya existe.");
      }
    }
  );

  // insert into full_name email password columns in users table

  connection.execute(
    `INSERT INTO users (full_name, email, password) VALUES (?,?,?)`,
    ["Admin Icaro", "admin@icaro.com", "adminpassword"],
    (err, results) => {
      if (err) {
        console.error("Error al crear la tabla users:", err);
      } else {
        console.log("Tabla users creada o ya existe.");
      }
    }
  );

  connection.execute(
    `INSERT INTO users (full_name, email, password) VALUES (?,?,?)`,
    ["Juan Perez", "juan.perez@example.com", "juanpassword"],
    (err, results) => {
      if (err) {
        console.error("Error al insertar usuario Juan Perez:", err);
      } else {
        console.log("Usuario Juan Perez insertado.");
      }
    }
  );

  connection.execute(
    `INSERT INTO users (full_name, email, password) VALUES (?,?,?)`,
    ["Maria Gomez", "maria.gomez@example.com", "mariapassword"],
    (err, results) => {
      if (err) {
        console.error("Error al insertar usuario Maria Gomez:", err);
      } else {
        console.log("Usuario Maria Gomez insertado.");
      }
    }
  );

  // mostrar todos los usuarios
  connection.execute(`SELECT * FROM users`, (err, results) => {
    if (err) {
      console.error("Error al obtener los usuarios:", err);
    } else {
      console.log("Usuarios:", results);
    }
  });
} catch (error) {
  console.error("Error al crear la tabla users:", error);
}
