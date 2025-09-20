const express = require('express');
const path = require('path');
const app = express();
const config = require('./config/config00.json');
const carrosRouter = require('./routes/carros00.router');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/carros', carrosRouter);
app.get('/', (req,res)=>res.redirect('/carros'));

const PORT = config.port || 3000;
app.listen(PORT, ()=>console.log(`Servidor en http://localhost:${PORT}`));
