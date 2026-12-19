const fetch = require('node-fetch');
const cache = new Map();

async function getAnswers(quizId) {
  const qid = String(quizId).split('/').pop().replace(/\D/g, '');
  if (cache.has(qid)) return cache.get(qid);

  const r = await fetch(`https://kahoot.it/rest/kahoots/${qid}`);
  if (!r.ok) throw new Error('quiz introuvable ' + r.status);
  const data = await r.json();

  // data.questions[i].choices[] avec correct:true
  const table = data.questions.map(q => {
    const good = q.choices.findIndex(c => c.correct);
    return good; // index de la bonne réponse
  });
  cache.set(qid, table);
  return table;
}
module.exports = { getAnswers };
