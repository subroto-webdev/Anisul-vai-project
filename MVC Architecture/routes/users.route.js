const express = require('express');
const { getUser, saveUsers } = require('../controllers/users.controllers');
const router = express.Router();


router.get('/', getUser)


router.post('/user', saveUsers)

module.exports = router;