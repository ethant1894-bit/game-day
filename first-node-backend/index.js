const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.port || 5000;

app.use(cors());
app.use(express.json());