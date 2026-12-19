const Kahoot = require('kahoot.js-updated');

// Bot "lobby" : se connecte, ne répond jamais, retente si kick
function spawnBot(pin, name) {
  let dead = false;

  const connect = () => {
    if (dead) return;
    const k = new Kahoot();
    k.on('disconnect', () => {
      setTimeout(connect, 3000); // reconnexion auto
    });
    k.join(pin, name).catch(() => setTimeout(connect, 5000));
  };
  connect();

  return () => { dead = true; }; // stopper ce bot
}

// Ton joueur principal : répond à tout, immédiatement
const KahootMain = require('kahoot.js-updated');
function spawnMain(pin, name, answers) {
  const k = new KahootMain();
  let i = 0;
  k.on('questionStart', (q) => {
    const good = answers[i++];
    if (good !== undefined && good >= 0) k.answerQuestion({ answerId: good });
  });
  k.join(pin, name);
  return k;
}

module.exports = { spawnBot, spawnMain };
