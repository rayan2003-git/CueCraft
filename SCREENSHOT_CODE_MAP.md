# Screenshot and code map

## 1. Correct email and password: role screen opens
Screenshots: 1a_login_input.png, 1b_login_output.png

**server.js (lines 15-22)**
```js
app.post('/api/login', (req, res) => locked(async () => {
  const { email = '', password = '' } = req.body;
  const u = (await database.load()).users.find(x => x.email.toLowerCase() === String(email).trim().toLowerCase());
  if (!u || !bcrypt.compareSync(String(password), u.password))
    return res.status(401).json({ error: 'Invalid email or password. Please check your credentials.' });
  const { password: _, ...user } = u;
  res.json({ user, token: jwt.sign({ id: u.user_id }, SECRET, { expiresIn: '8h' }) });
}).catch(e => res.status(500).json({ error: e.message })));
```
**public/index.html (lines 308-313)**
```js
      login(email, password) {
        const d = api('login', { email, password });
        sessionStorage.setItem('cc_token', d.token);
        this.setSession(d.user);
        return d.user;
      },
```
## 2. Stage Manager presses Start: timer runs
Screenshots: 2_start_running.png

**src/logic.js (lines 536-554)**
```js
      actAction(actId, action, actor) {
        const db = this.loadDB();
        const act = db.acts.find(a => a.act_id === actId);
        if (!act) throw new Error('Act not found');
        const nowIso = new Date().toISOString();

        if (action === 'START') {
          const active = db.acts.find(
            a => a.event_id === act.event_id && (a.status === 'RUNNING' || a.status === 'HOLD')
          );
          if (active) {
            throw new Error('Cannot start "' + act.title + '" while "' + active.title + '" is still active.');
          }
          act.status = 'RUNNING';
          act.actual_start = nowIso;
          act.elapsed_seconds = 0;
          act.last_resumed_at = nowIso;
          this.addLog(db, act.event_id, actId, actor.name, 'ACT_STARTED', 'Started "' + act.title + '"');
        } else if (action === 'HOLD') {
```
## 3. Act runs 5 minutes late: next times move
Screenshots: 3a_on_plan.png, 3b_late_times_moved.png

**src/logic.js (lines 165-195)**
```js
      recalculateSchedule(db, eventId) {
        const ev = db.events.find(e => e.event_id === eventId);
        if (!ev) return;

        const eventActs = db.acts
          .filter(a => a.event_id === eventId)
          .sort((a, b) => a.order_no - b.order_no);

        let cursor = new Date(ev.event_date + 'T' + ev.start_time + ':00').getTime();
        if (isNaN(cursor)) cursor = Date.now();

        for (const act of eventActs) {
          if (act.status === 'SKIPPED') continue;

          if (act.status === 'FINISHED') {
            const endMs = act.actual_end
              ? new Date(act.actual_end).getTime()
              : cursor + act.duration * 60000;
            cursor = endMs + (act.buffer_time || 0) * 60000;
          } else if (act.status === 'RUNNING' || act.status === 'HOLD') {
            const elapsedSec = this.getLiveElapsedSeconds(act);
            const plannedSec = act.duration * 60;
            const remainingSec = Math.max(0, plannedSec - elapsedSec);
            const projectedEnd = Date.now() + remainingSec * 1000;
            cursor = projectedEnd + (act.buffer_time || 0) * 60000;
          } else {
            act.estimated_start = new Date(cursor).toISOString();
            cursor = cursor + (act.duration + (act.buffer_time || 0)) * 60000;
          }
        }
      },
```
## 4. Performer presses Ready: console shows Ready
Screenshots: 4a_before_ready.png, 4b_press_ready.png, 4c_console_ready.png

**src/logic.js (lines 580-607)**
```js
      setReadiness(actId, readiness, actor) {
        const db = this.loadDB();
        const act = db.acts.find(a => a.act_id === actId);
        if (!act) throw new Error('Act not found');

        let assign = db.assignments.find(a => a.act_id === actId && a.user_id === actor.user_id);
        if (!assign) {
          assign = {
            assignment_id: db.counters.assignment_id++,
            act_id: actId,
            user_id: actor.user_id,
            readiness,
          };
          db.assignments.push(assign);
        } else {
          assign.readiness = readiness;
        }

        this.addLog(
          db,
          act.event_id,
          actId,
          actor.name,
          'READINESS_CHANGED',
          actor.name + ' marked ' + readiness.replace('_', ' ') + ' for "' + act.title + '"'
        );
        this.saveDB(db);
      },
```
## 5. GO cue: crew sees and confirms it
Screenshots: 5a_send_go.png, 5b_crew_sees_cue.png, 5c_crew_confirmed.png

**src/logic.js (lines 609-641)**
```js
      sendCue(payload, actor) {
        const db = this.loadDB();
        const act = db.acts.find(a => a.act_id === Number(payload.act_id));
        if (!act) throw new Error('Act not found');

        const targets = payload.target_user_ids && payload.target_user_ids.length
          ? payload.target_user_ids.map(Number)
          : db.assignments.filter(a => a.act_id === act.act_id).map(a => a.user_id);

        if (!targets.length) {
          throw new Error('No team members are assigned to this act.');
        }

        const nowIso = new Date().toISOString();
        targets.forEach(uid => {
          db.cues.unshift({
            cue_id: db.counters.cue_id++,
            act_id: act.act_id,
            user_id: uid,
            type: payload.type,
            message: (payload.message || '').trim() || (payload.type + ' cue for ' + act.title),
            sent_at: nowIso,
            acknowledged_at: null,
          });
        });

        const names = targets
          .map(uid => (db.users.find(u => u.user_id === uid) || {}).name)
          .filter(Boolean)
          .join(', ');
        this.addLog(db, act.event_id, act.act_id, actor.name, 'CUE_' + payload.type, 'Sent ' + payload.type + ' cue to ' + names + ' for "' + act.title + '"');
        this.saveDB(db);
      },
```
**src/logic.js (lines 643-655)**
```js
      acknowledgeCue(cueId, actor) {
        const db = this.loadDB();
        const cue = db.cues.find(c => c.cue_id === cueId);
        if (!cue) throw new Error('Cue not found');
        if (!cue.acknowledged_at) {
          cue.acknowledged_at = new Date().toISOString();
          const act = db.acts.find(a => a.act_id === cue.act_id);
          if (act) {
            this.addLog(db, act.event_id, act.act_id, actor.name, 'CUE_ACKNOWLEDGED', actor.name + ' acknowledged ' + cue.type + ' cue for "' + act.title + '"');
          }
          this.saveDB(db);
        }
      },
```
## 6. A second act cannot start
Screenshots: 6_second_act_blocked.png

**src/logic.js (lines 542-548)**
```js
        if (action === 'START') {
          const active = db.acts.find(
            a => a.event_id === act.event_id && (a.status === 'RUNNING' || a.status === 'HOLD')
          );
          if (active) {
            throw new Error('Cannot start "' + act.title + '" while "' + active.title + '" is still active.');
          }
```
