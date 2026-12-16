const express = require('express');
const { UserCreate } = require('../Controller/UserController');

const UserRoutes = express.Router();

UserRoutes.post('/create', UserCreate);


module.exports = {UserRoutes};