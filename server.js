const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

let users = []; // In-memory storage
let comments = {}; // { url: [ {user, text} ] }

app.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username)) {
    return res.json({ success: false, message: 'User exists' });
  }
  users.push({ username, password });
  res.json({ success: true });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ success: true, user: { username } });
  } else {
    res.json({ success: false });
  }
});

app.get('/comments', (req, res) => {
  const url = req.query.url;
  res.json({ comments: comments[url] || [] });
});

app.post('/comment', (req, res) => {
  const { username, text, url } = req.body;
  if (!comments[url]) comments[url] = [];
  // Check if user already commented
  if (comments[url].find(c => c.user === username)) {
    return res.json({ success: false, message: 'Already commented' });
  }
  comments[url].push({ user: username, text });
  res.json({ success: true });
});

app.listen(3000, () => console.log('Server running on port 3000'));
