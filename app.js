// import el framework para crear la app
const express = require("express");
const app = express();
const createPDF = require("./create-pdf");
const path = require("path");
const userValidation = require("./middlewares/userValidation");
const RestaurantController = require("./controllers/RestaurantController");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const jwt = require("jsonwebtoken");
const cors = require("cors");

app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

//middleware
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "DELETE", "UPDATE", "PUT", "PATCH"],
    credentials: true,
  })
);
app.use(express.json()); // para parsear JSON
app.use(express.urlencoded({ extended: true })); // para datos de formularios
app.use(express.static("public")); // archivos estaticos
app.use(cookieParser("mi_secreto_dos"));
app.use(
  session({
    secret: "mi_secreto",
  })
);

//rutas raiz: "/"
app.get("/", (req, res) => {
  res.render("index", {
    title: "Página de inicio Icaro",
    message: "¡Hola, mundo!",
  });
});

//ruta /users
app.post("/users", userValidation, (req, res) => {
  res.status(200).end("Lista de usuarios");
});

//Ruta login
app.get("/login", function (req, res) {
  const t = {
    es: {
      LOGIN_FORM_title: "Ingresar a mi cuenta Icaro",
      EMAIL_label: "Correo electrónico",
      PASSWORD_label: "Contraseña",
      LOGIN_BUTTON_label: "Iniciar sesión",
    },
    en: {
      LOGIN_FORM_title: "Log in to my Icaro account",
      EMAIL_label: "Email",
      PASSWORD_label: "Password",
      LOGIN_BUTTON_label: "Log in",
    },
  };

  if (req.query.lang) {
    res.cookie("lang", req.query.lang, { signed: true });
  } else {
    res.cookie("lang", "es", { signed: true });
  }

  res.render("login", {
    title: "Página de Login Icaro",
    t: t[req.cookies.lang || "es"],
  });
});

//ruta post login
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  // Aquí iría la lógica de autenticación
  const token = jwt.sign({ session_id: 12345 }, "secreto123", {
    expiresIn: "1h",
  });

  res.send({
    message: "Inicio de sesión exitoso",
    token: token,
    body: req.body,
    session: req.session,
    cookies: req.cookies,
  });
});

app.get("/statements", (req, res) => {
  // Aquí iría la lógica para verificar el token JWT
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) res.status(401).send("Acceso no autorizado");

  jwt.verify(token, "secreto123", (err, decoded) => {
    if (err) {
      return res.status(401).send("Token inválido");
    } else {
      res.send("Acceso a los estados financieros");
    }
  });
});

// Restaurant routes
app.get("/restaurants", RestaurantController.index);
app.get("/restaurants/:id", RestaurantController.show);
app.post("/restaurants", RestaurantController.create);
app.patch("/restaurants/:id", RestaurantController.update);
app.delete("/restaurants/:id", RestaurantController.destroy);

//ruta /producto
app.get("/producto/:id", (req, res) => {
  const productId = req.params.id;
  res.render("producto", {
    title: "Página de inicio Icaro",
    id: productId,
  });
});

//ruta dinamica /users/:id
app.get("/users/:id", (req, res) => {
  if (isNaN(req.params.id)) {
    return res.status(400).json({ error: "El ID debe ser un número" });
  }
  res.json({
    id: req.params.id,
    name: "Juan",
  });
});

//ruta dinamica /nombre
app.get("/:name", (req, res) => {
  const nombre = req.params.name;
  res.send(`Hola, ${nombre}!`);
});

//crear PDF
app.post("/pdf", (req, res) => {
  // Lógica para crear el PDF usando createPDF

  createPDF(req.body.content, req.body.filename);
  res.send("PDF creado exitosamente");
});

//ver PDF
app.get("/pdf/:filename", (req, res) => {
  const options = {
    root: path.join(__dirname),
    dotfiles: "deny",
    headers: {
      "x-timestamp": Date.now(),
      "x-sent": true,
    },
  };
  const filename = req.params.filename + ".pdf";
  res.sendFile(filename, options);
});

app.listen(3000);
