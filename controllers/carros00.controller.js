const fs = require('fs');
const path = require('path');
const dataPath = path.join(__dirname, '..', 'data', 'carros00.json');

let carros = [];
if (fs.existsSync(dataPath)) {
  carros = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
}

function save() {
  fs.writeFileSync(dataPath, JSON.stringify(carros, null, 2), 'utf8');
}

function index(req, res) {
  res.render('index00', { carros });
}

function createForm(req, res) {
  res.render('create00');
}

function create(req, res) {
  const { id, marca } = req.body;
  if (!id || !marca) return res.send('Faltan datos');
  if (carros.find(c => c.id === id)) return res.send('El ID ya existe');
  carros.push({ id, marca });
  save();
  res.redirect('/carros');
}

function show(req, res) {
  const id = req.params.id;
  const carro = carros.find(c => c.id === id);
  res.render('show00', { carro });
}

function search(req, res) {
  const { id, marca } = req.query;
  let results = carros;
  if (id) results = results.filter(c => c.id === id);
  if (marca) results = results.filter(c => c.marca.toLowerCase().includes(marca.toLowerCase()));
  res.render('index00', { carros: results });
}

module.exports = { index, createForm, create, show, search };
