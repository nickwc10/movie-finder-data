const express = require('express');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();

const cache = {};

app.use(morgan('dev'));
app.use(bodyParser.json());

// When making calls to the OMDB API make sure to append the '&apikey=8730e0e' parameter
app.get('/', (req, res) => {
  if (cache[req.url]) {
    res.json(cache[req.url]);
  } else {
    axios.get('http://www.omdbapi.com', {
      params: {
        apiKey: '8730e0e',
        ...req.query
      }
    })
    .then(response => {
        cache[req.url] = response.data;
        res.json(response.data);
    })
    .catch(error => {
        console.error(error);
        res.status(500).json({ error: 'An error occurred while fetching data from the OMDB API' });
    });
  }
});

module.exports = app;