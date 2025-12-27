//Controlador que se encarga de manejar las operaciones relacionadas con los restaurantes

const Restaurant = require("../models/Restaurant");

// GET /restaurants
function index(req, res) {
  res.send(Restaurant.getAll());
}

// GET /restaurants/:id
function show(req, res) {
  const restaurantId = req.params.id;
  res.send(Restaurant.findById(restaurantId));
}

// POST /restaurants
function create(req, res) {
  const newRestaurantData = req.body;
  res.send(Restaurant.store(newRestaurantData));
}

// PAtch /restaurants/:id
function update(req, res) {
  const { id } = req.params;
  const { body } = req;
  const updated = Restaurant.edit(id, body);
  res.send("");
}

// DELETE /restaurants/:id
function destroy(req, res) {
  const { id } = req.params;
  const deleted = Restaurant.remove(id);
  res.send(deleted);
}

module.exports = {
  index,
  show,
  create,
  update,
  destroy,
};
