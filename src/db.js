// DATABASE: PostgreSQL (embedded PGlite, data saved in ./data)
const fs = require('fs'), path = require('path');
const { PGlite } = require('@electric-sql/pglite');
const bcrypt = require('bcryptjs');
const pg = new PGlite(path.join(__dirname, '..', 'data'));
const TABLES = { users: 'user_id', events: 'event_id', acts: 'act_id', assignments: 'assignment_id', cues: 'cue_id DESC', logs: 'log_id DESC' };

async function load() {
  const db = {};
  for (const [t, order] of Object.entries(TABLES)) {
    const r = await pg.query(`SELECT to_jsonb(x) AS row FROM ${t} x ORDER BY ${order}`);
    db[t] = r.rows.map(v => v.row);
  }
  db.counters = (await pg.query('SELECT data FROM counters')).rows[0].data;
  return db;
}
// Writes the whole state in one transaction (all or nothing)
async function save(db) {
  db.users.forEach(u => { if (!u.password.startsWith('$2')) u.password = bcrypt.hashSync(u.password, 10); });
  await pg.transaction(async tx => {
    for (const t of Object.keys(TABLES).reverse()) await tx.query(`DELETE FROM ${t}`);
    for (const t of Object.keys(TABLES))
      await tx.query(`INSERT INTO ${t} SELECT * FROM jsonb_populate_recordset(NULL::${t}, $1::jsonb)`, [JSON.stringify(db[t])]);
    await tx.query('DELETE FROM counters');
    await tx.query('INSERT INTO counters VALUES ($1::jsonb)', [JSON.stringify(db.counters)]);
  });
}
async function init(seed) {
  await pg.exec(fs.readFileSync(path.join(__dirname, '..', 'database', 'schema.sql'), 'utf8'));
  if (!(await pg.query('SELECT 1 FROM counters')).rows.length) await save(seed());
}
module.exports = { load, save, init, close: () => pg.close() };
