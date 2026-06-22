const express = require('express');
const path = require('path');
const workingHours = require('./middleware/workingHours');

const app = express();

// middleware
app.use(workingHours);

// static CSS
app.use(express.static('public'));

// template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// routes
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

// server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});