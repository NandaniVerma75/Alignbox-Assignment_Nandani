const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.post('/send', (req, res) => {
  const { sender, message } = req.body;
  db.query('INSERT INTO messages (sender, message) VALUES (?, ?)', [sender, message], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ success: true });
  });
});

app.get('/messages', (req, res) => {
  db.query('SELECT * FROM messages ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));