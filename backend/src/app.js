require('dotenv').config();
const express = require('express');
const indexRoutes = require('./routes/index.routes');
const authRoutes = require('./routes/auth.routes');
const cookieParser = require('cookie-parser');


const path = require('path');

const app = express();

app.set("views", path.join(__dirname, "../../frontend/views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "../../frontend/public"))); // Serve static files from the frontend/public directory

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/', indexRoutes);
app.use('/auth', authRoutes);

module.exports = app;