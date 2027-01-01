const express = require('express')
const db_connection = require('./config/db');
db_connection();
const cookieParser = require('cookie-parser')
const router = require('./src/routes/auth.routes')
const app = express() 

// middleware
app.use(cookieParser());
app.use(express.json());
app.use('/api/user', router);


module.exports = app;