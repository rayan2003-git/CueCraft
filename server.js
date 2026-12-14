// BACK END: Express REST API with JWT login and role check
const express = require('express'), path = require('path');
const jwt = require('jsonwebtoken'), bcrypt = require('bcryptjs');
const database = require('./src/db');
const { Store, buildInitialSeed } = require('./src/logic');
const SECRET = process.env.JWT_SECRET || require('crypto').randomBytes(32).toString('hex');
const MANAGER_ONLY = ['createEvent','createMember','updateMember','deleteMember','createAct','updateAct','deleteAct','reorderAct','actAction','sendCue'];
const ALLOWED = [...MANAGER_ONLY, 'getState', 'setReadiness', 'acknowledgeCue'];
const app = express();
app.use(express.json(), express.static(path.join(__dirname, 'public')));

let queue = Promise.resolve(); // one request at a time, so only one act can start
const locked = fn => { const run = queue.then(fn); queue = run.catch(() => {}); return run; };

app.post('/api/login', (req, res) => locked(async () => {
  const { email = '', password = '' } = req.body;
  const u = (await database.load()).users.find(x => x.email.toLowerCase() === String(email).trim().toLowerCase());
  if (!u || !bcrypt.compareSync(String(password), u.password))
    return res.status(401).json({ error: 'Invalid email or password. Please check your credentials.' });
  const { password: _, ...user } = u;
  res.json({ user, token: jwt.sign({ id: u.user_id }, SECRET, { expiresIn: '8h' }) });
}).catch(e => res.status(500).json({ error: e.message })));

app.post('/api/:method', (req, res) => locked(async () => {
  const { method } = req.params;
  if (!ALLOWED.includes(method)) return res.status(404).json({ error: 'Unknown action' });
  const db = await database.load();
  let user;
  try {
    const { id } = jwt.verify((req.headers.authorization || '').slice(7), SECRET);
    user = db.users.find(u => u.user_id === id);
  } catch {}
  if (!user) return res.status(401).json({ error: 'Please sign in again.' });
  if (MANAGER_ONLY.includes(method) && user.role !== 'STAGE_MANAGER')
    return res.status(403).json({ error: 'Only the Stage Manager can do this.' });
  const args = req.body.args || [];
  if (method !== 'getState') args[Store[method].length - 1] = user; // actor comes from the token
  if (method === 'acknowledgeCue' && !db.cues.some(c => c.cue_id === args[0] && c.user_id === user.user_id))
    return res.status(403).json({ error: 'This cue is not yours.' });
  Store.db = db;
  const result = Store[method](...args);
  await database.save(Store.db);
  res.json({ result: result ?? null });
}).catch(e => res.status(400).json({ error: e.message })));

for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(sig, () => locked(database.close).finally(() => process.exit())); // clean shutdown
const PORT = process.env.PORT || 3000;
database.init(buildInitialSeed).then(() => app.listen(PORT, () => { console.log('CueCraft running: http://localhost:' + PORT); if (process.env.OPEN_BROWSER) require('child_process').exec('start http://localhost:' + PORT); }));
