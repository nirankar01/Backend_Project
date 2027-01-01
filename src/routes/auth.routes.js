const express = require('express');
const { userCreate, loginUser } = require('../controller/userController');
const userModel = require('../models/userModel');
const router = express.Router();
 

router.post('/create',userCreate);
router.post('/login',loginUser);



module.exports = router; 