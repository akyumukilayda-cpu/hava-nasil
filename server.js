const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
app.use(express.json({ limit: '1kb' }));

const db = new Database(process.env.DB_PATH || path.join(__dirname, 'votes.db'));
db.exec(`CREATE TABLE IF NOT EXISTS votes(
  date TEXT NOT NULL, uid TEXT NOT NULL, slot INTEGER NOT NULL,
  mood INTEGER NOT NULL, ts INTEGER NOT NULL,
  PRIMARY KEY (date, uid))`);   // günde bir oy kuralı veritabanında

const TZ = 'Europe/Istanbul';
const now = () => {
  const d = new Date();
  const date = d.toLocaleDateString('sv-SE', { timeZone: TZ });
  const h = parseInt(d.toLocaleString('en-GB', { timeZone: TZ, hour: '2-digit', hourCycle: 'h23' }), 10);
  return { date, slot: h < 12 ? 0 : h < 18 ? 1 : 2 };
};

app.get('/api/votes', (req, res) => {
  const { date } = now();
  const votes = db.prepare("SELECT date, slot, mood FROM votes WHERE date >= date('now','-31 day')").all();
  const uid = String(req.query.uid || '');
  const row = db.prepare('SELECT mood FROM votes WHERE date=? AND uid=?').get(date, uid);
  res.json({ votes, mine: row ? row.mood : null });
});

app.post('/api/vote', (req, res) => {
  const uid = String(req.body.uid || ''), mood = Number(req.body.mood);
  if (!/^[a-z0-9]{6,40}$/.test(uid) || !Number.isInteger(mood) || mood < 1 || mood > 5)
    return res.status(400).json({ error: 'geçersiz oy' });
  const { date, slot } = now();
  try {
    db.prepare('INSERT INTO votes(date,uid,slot,mood,ts) VALUES(?,?,?,?,?)').run(date, uid, slot, mood, Date.now());
    res.json({ ok: true });
  } catch (e) {
    res.status(409).json({ error: 'bugün zaten oy verdin' });
  }
});

app.use(express.static(path.join(__dirname, 'public')));
app.listen(process.env.PORT || 3000, () => console.log('Sunucu hazır'));
