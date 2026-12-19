const express = require('express');
const { getAnswers } = require('./quiz');
const { spawnBot, spawnMain } = require('./player');

const app = express();
app.use(express.json());
app.use(express.static('public'));

let answers = [];
let stopBots = [];

app.post('/load', async (req, res) => {
  try {
    answers = await getAnswers(req.body.quizId);
    res.json({ ok: true, questions: answers.length });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.post('/main', (req, res) => {
  const { pin, name } = req.body;
  if (!answers.length) return res.status(400).json({ error: 'quiz pas chargé' });
  spawnMain(pin, name, answers);
  res.json({ ok: true });
});

app.post('/bots', (req, res) => {
  const { pin, prefix, count } = req.body;
  const n = Math.min(Number(count) || 0, 200);
  for (let i = 1; i <= n; i++) {
    stopBots.push(spawnBot(pin, `${prefix}${i}`));
  }
  res.json({ ok: true, spawned: n });
});

app.post('/bots/stop', (req, res) => {
  stopBots.forEach(f => f());
  stopBots = [];
  res.json({ ok: true });
});

app.listen(3000, () => console.log('http://localhost:3000'));
