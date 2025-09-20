const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/carros00.controller');

router.get('/', ctrl.index);
router.get('/create', ctrl.createForm);
router.post('/create', ctrl.create);
router.get('/show/:id', ctrl.show);
router.get('/search', ctrl.search);

module.exports = router;