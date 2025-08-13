const express = require('express');
const routes = express.Router();


const Automovel = require('./controllers/automovel.js');
const Estadia = require('./controllers/estadia.js');


routes.get('/', (req, res) => {
    res.send({ titulo: 'API Estacionamento respondendo' });
});

routes.get('/api/automoveis', Automovel.read);
routes.post('/api/automoveis', Automovel.create);
routes.patch('/api/automoveis/:id', Automovel.update);
routes.delete('/api/automoveis/:id', Automovel.del);

routes.get('/api/estadias', Estadia.read);
routes.post('/api/estadias', Estadia.create);
routes.patch('/api/estadias/:id', Estadia.update);
routes.delete('/api/estadias/:id', Estadia.del);


routes.get('/', (req, res) => {
    res.send('API Estacionamento respondendo');
});

module.exports = routes;