// SHOW LOGIC (moved from the old HTML file to the server)
    const CONFIG = {
      POLL_INTERVAL_MS: 5000,
      STORAGE_KEY: 'cuecraft_prod_db_v3',
      SESSION_KEY: 'cuecraft_prod_session_v3',
      ROLE_LABELS: {
        STAGE_MANAGER: 'Stage Manager',
        PERFORMER: 'Performer',
        TECHNICAL_CREW: 'Technical Crew',
      },
    };

    // ==================== INITIAL SEED DATA ====================
    function buildInitialSeed() {
      const today = new Date();
      const dateStr = today.toISOString().slice(0, 10);
      const startBase = new Date(dateStr + 'T18:00:00');

      return {
        users: [
          { user_id: 1, name: 'Dishan', email: 'dishan@cuecraft.edu', password: 'dishan123', role: 'STAGE_MANAGER', department: 'Stage Management' },
          { user_id: 2, name: 'Rayan', email: 'rayan@cuecraft.edu', password: 'rayan123', role: 'PERFORMER', department: 'Drama & Theatre' },
          { user_id: 3, name: 'Alamin', email: 'alamin@cuecraft.edu', password: 'alamin123', role: 'PERFORMER', department: 'Dance & Music' },
          { user_id: 4, name: 'Mahfuz', email: 'mahfuz@cuecraft.edu', password: 'mahfuz123', role: 'TECHNICAL_CREW', department: 'Sound Engineering' },
          { user_id: 5, name: 'Muntasir', email: 'muntasir@cuecraft.edu', password: 'muntasir123', role: 'TECHNICAL_CREW', department: 'Stage Lighting' },
          { user_id: 6, name: 'Nusrat', email: 'nusrat@cuecraft.edu', password: 'nusrat123', role: 'PERFORMER', department: 'Vocal & Classical Music' },
          { user_id: 7, name: 'Tasnim', email: 'tasnim@cuecraft.edu', password: 'tasnim123', role: 'PERFORMER', department: 'Contemporary Dance' },
          { user_id: 8, name: 'Sadia', email: 'sadia@cuecraft.edu', password: 'sadia123', role: 'PERFORMER', department: 'Poetry & Anchoring' },
          { user_id: 9, name: 'Farhan', email: 'farhan@cuecraft.edu', password: 'farhan123', role: 'PERFORMER', department: 'Acoustic Guitar & Band' },
        ],
        events: [
          {
            event_id: 1,
            title: 'DIU Annual Cultural Night 2026',
            event_date: dateStr,
            start_time: '18:00',
            created_by: 1,
          },
        ],
        acts: [
          {
            act_id: 1,
            event_id: 1,
            title: 'Opening Welcome & National Anthem',
            order_no: 1,
            duration: 8,
            buffer_time: 2,
            status: 'UPCOMING',
            estimated_start: startBase.toISOString(),
            actual_start: null,
            actual_end: null,
            elapsed_seconds: 0,
            last_resumed_at: null,
          },
          {
            act_id: 2,
            event_id: 1,
            title: 'Group Folk Dance',
            order_no: 2,
            duration: 12,
            buffer_time: 5,
            status: 'UPCOMING',
            estimated_start: new Date(startBase.getTime() + 10 * 60000).toISOString(),
            actual_start: null,
            actual_end: null,
            elapsed_seconds: 0,
            last_resumed_at: null,
          },
          {
            act_id: 3,
            event_id: 1,
            title: 'Stage Drama: Echoes of Tomorrow',
            order_no: 3,
            duration: 18,
            buffer_time: 5,
            status: 'UPCOMING',
            estimated_start: new Date(startBase.getTime() + 27 * 60000).toISOString(),
            actual_start: null,
            actual_end: null,
            elapsed_seconds: 0,
            last_resumed_at: null,
          },
          {
            act_id: 4,
            event_id: 1,
            title: 'Acoustic Band Finale',
            order_no: 4,
            duration: 15,
            buffer_time: 5,
            status: 'UPCOMING',
            estimated_start: new Date(startBase.getTime() + 50 * 60000).toISOString(),
            actual_start: null,
            actual_end: null,
            elapsed_seconds: 0,
            last_resumed_at: null,
          },
        ],
        assignments: [
          { assignment_id: 1, act_id: 1, user_id: 4, readiness: 'READY' },
          { assignment_id: 2, act_id: 1, user_id: 5, readiness: 'READY' },
          { assignment_id: 3, act_id: 1, user_id: 6, readiness: 'READY' },
          { assignment_id: 4, act_id: 1, user_id: 8, readiness: 'READY' },
          { assignment_id: 5, act_id: 2, user_id: 3, readiness: 'NOT_READY' },
          { assignment_id: 6, act_id: 2, user_id: 7, readiness: 'READY' },
          { assignment_id: 7, act_id: 2, user_id: 4, readiness: 'READY' },
          { assignment_id: 8, act_id: 2, user_id: 5, readiness: 'NOT_READY' },
          { assignment_id: 9, act_id: 3, user_id: 2, readiness: 'NOT_READY' },
          { assignment_id: 10, act_id: 3, user_id: 8, readiness: 'NOT_READY' },
          { assignment_id: 11, act_id: 3, user_id: 4, readiness: 'NOT_READY' },
          { assignment_id: 12, act_id: 3, user_id: 5, readiness: 'NOT_READY' },
          { assignment_id: 13, act_id: 4, user_id: 3, readiness: 'NOT_READY' },
          { assignment_id: 14, act_id: 4, user_id: 6, readiness: 'NOT_READY' },
          { assignment_id: 15, act_id: 4, user_id: 9, readiness: 'NOT_READY' },
          { assignment_id: 16, act_id: 4, user_id: 4, readiness: 'NOT_READY' },
          { assignment_id: 17, act_id: 4, user_id: 5, readiness: 'NOT_READY' },
        ],
        cues: [],
        logs: [
          {
            log_id: 1,
            event_id: 1,
            act_id: null,
            actor_name: 'Dishan',
            action: 'EVENT_CREATED',
            details: 'Initialized DIU Annual Cultural Night 2026',
            created_at: new Date().toISOString(),
          },
        ],
        counters: { user_id: 10, event_id: 2, act_id: 5, assignment_id: 18, cue_id: 1, log_id: 2 },
      };
    }

    // ==================== DYNAMIC SCHEDULE ENGINE ====================
    const Engine = {
      getLiveElapsedSeconds(act) {
        if (!act) return 0;
        let secs = act.elapsed_seconds || 0;
        if (act.status === 'RUNNING' && act.last_resumed_at) {
          secs += Math.floor((Date.now() - new Date(act.last_resumed_at).getTime()) / 1000);
        }
        return Math.max(0, secs);
      },

      formatDuration(seconds) {
        const abs = Math.max(0, Math.floor(seconds));
        const mins = Math.floor(abs / 60);
        const secs = abs % 60;
        return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
      },

      formatTime(isoString) {
        if (!isoString) return '—';
        const d = new Date(isoString);
        if (isNaN(d.getTime())) return '—';
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      },

      formatDateTime(isoString) {
        if (!isoString) return '—';
        const d = new Date(isoString);
        if (isNaN(d.getTime())) return '—';
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      },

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

      exportCSV(eventObj, acts, logs) {
        const esc = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
        const rows = [];

        rows.push(['CUECRAFT SHOW REPORT', eventObj ? eventObj.title : 'Event', eventObj ? eventObj.event_date : '']);
        rows.push([]);
        rows.push(['RUN OF SHOW SUMMARY']);
        rows.push(['Order', 'Act Title', 'Status', 'Planned (min)', 'Buffer (min)', 'Est. Start', 'Actual Start', 'Actual End', 'Elapsed (mm:ss)']);

        acts.forEach(a => {
          rows.push([
            a.order_no,
            a.title,
            a.status,
            a.duration,
            a.buffer_time,
            this.formatTime(a.estimated_start),
            this.formatTime(a.actual_start),
            this.formatTime(a.actual_end),
            this.formatDuration(this.getLiveElapsedSeconds(a)),
          ]);
        });

        rows.push([]);
        rows.push(['CHRONOLOGICAL SHOW LOG']);
        rows.push(['Timestamp', 'Actor', 'Action', 'Details']);

        logs.forEach(l => {
          rows.push([
            this.formatDateTime(l.created_at),
            l.actor_name || 'System',
            l.action,
            l.details,
          ]);
        });

        const csv = rows.map(r => r.map(esc).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        const slug = (eventObj ? eventObj.title : 'cuecraft').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        link.download = slug + '-report.csv';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
      },
    };

    // ==================== PERSISTENT DATA STORE ====================
    const Store = {
      loadDB() {
        const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
        if (!raw) {
          const seed = buildInitialSeed();
          localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(seed));
          return seed;
        }
        try {
          const parsed = JSON.parse(raw);
          if (!parsed.counters) parsed.counters = {};
          if (!parsed.counters.user_id) {
            parsed.counters.user_id = parsed.users.reduce((m, u) => Math.max(m, u.user_id), 0) + 1;
          }
          return parsed;
        } catch (err) {
          const seed = buildInitialSeed();
          localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(seed));
          return seed;
        }
      },

      saveDB(db) {
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(db));
      },

      addLog(db, eventId, actId, actorName, action, details) {
        db.logs.unshift({
          log_id: db.counters.log_id++,
          event_id: eventId,
          act_id: actId,
          actor_name: actorName,
          action,
          details,
          created_at: new Date().toISOString(),
        });
      },

      getSession() {
        try {
          return JSON.parse(sessionStorage.getItem(CONFIG.SESSION_KEY) || 'null');
        } catch (err) {
          return null;
        }
      },

      setSession(user) {
        if (!user) {
          sessionStorage.removeItem(CONFIG.SESSION_KEY);
        } else {
          sessionStorage.setItem(CONFIG.SESSION_KEY, JSON.stringify(user));
        }
      },

      login(email, password) {
        const db = this.loadDB();
        const found = db.users.find(
          u => u.email.toLowerCase() === String(email).trim().toLowerCase() && u.password === password
        );
        if (!found) {
          throw new Error('Invalid email or password. Please check your credentials.');
        }
        const safeUser = {
          user_id: found.user_id,
          name: found.name,
          email: found.email,
          role: found.role,
          department: found.department,
        };
        this.setSession(safeUser);
        return safeUser;
      },

      logout() {
        this.setSession(null);
      },

      getState(eventId) {
        const db = this.loadDB();
        const targetEventId = eventId || (db.events[0] && db.events[0].event_id);
        if (targetEventId) {
          Engine.recalculateSchedule(db, targetEventId);
          this.saveDB(db);
        }
        return {
          events: db.events,
          acts: db.acts.filter(a => a.event_id === targetEventId).sort((a, b) => a.order_no - b.order_no),
          assignments: db.assignments,
          cues: db.cues,
          logs: db.logs.filter(l => l.event_id === targetEventId),
          users: db.users.map(({ password, ...u }) => u),
        };
      },

      createEvent(payload, actor) {
        const db = this.loadDB();
        const ev = {
          event_id: db.counters.event_id++,
          title: payload.title.trim(),
          event_date: payload.event_date,
          start_time: payload.start_time,
          created_by: actor.user_id,
        };
        db.events.push(ev);
        this.addLog(db, ev.event_id, null, actor.name, 'EVENT_CREATED', 'Created event "' + ev.title + '"');
        this.saveDB(db);
        return ev;
      },

      createMember(payload, eventId, actor) {
        const db = this.loadDB();
        const cleanEmail = String(payload.email).trim().toLowerCase();
        if (db.users.some(u => u.email.toLowerCase() === cleanEmail)) {
          throw new Error('A team member with this email already exists.');
        }
        const member = {
          user_id: db.counters.user_id++,
          name: payload.name.trim(),
          email: cleanEmail,
          password: payload.password,
          role: payload.role,
          department: payload.department.trim(),
        };
        db.users.push(member);
        if (eventId) {
          this.addLog(
            db,
            eventId,
            null,
            actor.name,
            'MEMBER_ADDED',
            'Added ' + member.name + ' (' + CONFIG.ROLE_LABELS[member.role] + ' - ' + member.department + ')'
          );
        }
        this.saveDB(db);
        return member;
      },

      updateMember(userId, payload, eventId, actor) {
        const db = this.loadDB();
        const member = db.users.find(u => u.user_id === userId);
        if (!member) throw new Error('Team member not found.');

        const cleanEmail = String(payload.email).trim().toLowerCase();
        if (db.users.some(u => u.user_id !== userId && u.email.toLowerCase() === cleanEmail)) {
          throw new Error('Another team member already uses this email.');
        }

        member.name = payload.name.trim();
        member.email = cleanEmail;
        member.role = payload.role;
        member.department = payload.department.trim();
        if (payload.password && payload.password.trim()) {
          member.password = payload.password.trim();
        }

        if (eventId) {
          this.addLog(db, eventId, null, actor.name, 'MEMBER_UPDATED', 'Updated profile for ' + member.name);
        }
        this.saveDB(db);
        return member;
      },

      deleteMember(userId, eventId, actor) {
        if (userId === actor.user_id) {
          throw new Error('You cannot remove your own active Stage Manager account.');
        }
        const db = this.loadDB();
        const member = db.users.find(u => u.user_id === userId);
        if (!member) throw new Error('Team member not found.');

        db.users = db.users.filter(u => u.user_id !== userId);
        db.assignments = db.assignments.filter(a => a.user_id !== userId);
        db.cues = db.cues.filter(c => c.user_id !== userId);

        if (eventId) {
          this.addLog(db, eventId, null, actor.name, 'MEMBER_REMOVED', 'Removed ' + member.name + ' from roster');
        }
        this.saveDB(db);
      },

      createAct(eventId, payload, actor) {
        const db = this.loadDB();
        const existing = db.acts.filter(a => a.event_id === eventId);
        const maxOrder = existing.reduce((m, a) => Math.max(m, a.order_no), 0);
        const act = {
          act_id: db.counters.act_id++,
          event_id: eventId,
          title: payload.title.trim(),
          order_no: maxOrder + 1,
          duration: Number(payload.duration),
          buffer_time: Number(payload.buffer_time || 0),
          status: 'UPCOMING',
          estimated_start: new Date().toISOString(),
          actual_start: null,
          actual_end: null,
          elapsed_seconds: 0,
          last_resumed_at: null,
        };
        db.acts.push(act);
        (payload.assignee_ids || []).forEach(uid => {
          db.assignments.push({
            assignment_id: db.counters.assignment_id++,
            act_id: act.act_id,
            user_id: Number(uid),
            readiness: 'NOT_READY',
          });
        });
        Engine.recalculateSchedule(db, eventId);
        this.addLog(db, eventId, act.act_id, actor.name, 'ACT_ADDED', 'Added "' + act.title + '" (' + act.duration + 'm + ' + act.buffer_time + 'm buffer)');
        this.saveDB(db);
        return act;
      },

      updateAct(actId, payload, actor) {
        const db = this.loadDB();
        const act = db.acts.find(a => a.act_id === actId);
        if (!act) throw new Error('Act not found');

        act.title = payload.title.trim();
        act.duration = Number(payload.duration);
        act.buffer_time = Number(payload.buffer_time || 0);

        const prevMap = new Map(
          db.assignments.filter(a => a.act_id === actId).map(a => [a.user_id, a.readiness])
        );
        db.assignments = db.assignments.filter(a => a.act_id !== actId);
        (payload.assignee_ids || []).forEach(uid => {
          const idNum = Number(uid);
          db.assignments.push({
            assignment_id: db.counters.assignment_id++,
            act_id: actId,
            user_id: idNum,
            readiness: prevMap.get(idNum) || 'NOT_READY',
          });
        });

        Engine.recalculateSchedule(db, act.event_id);
        this.addLog(db, act.event_id, actId, actor.name, 'ACT_UPDATED', 'Updated "' + act.title + '"');
        this.saveDB(db);
        return act;
      },

      deleteAct(actId, actor) {
        const db = this.loadDB();
        const act = db.acts.find(a => a.act_id === actId);
        if (!act) throw new Error('Act not found');
        if (act.status === 'RUNNING' || act.status === 'HOLD') {
          throw new Error('Cannot delete an active act. Finish or skip it first.');
        }
        const eventId = act.event_id;
        db.acts = db.acts.filter(a => a.act_id !== actId);
        db.assignments = db.assignments.filter(a => a.act_id !== actId);
        db.acts
          .filter(a => a.event_id === eventId)
          .sort((a, b) => a.order_no - b.order_no)
          .forEach((a, idx) => { a.order_no = idx + 1; });

        Engine.recalculateSchedule(db, eventId);
        this.addLog(db, eventId, null, actor.name, 'ACT_DELETED', 'Removed "' + act.title + '"');
        this.saveDB(db);
      },

      reorderAct(actId, direction, actor) {
        const db = this.loadDB();
        const act = db.acts.find(a => a.act_id === actId);
        if (!act || act.status !== 'UPCOMING') {
          throw new Error('Only upcoming acts can be reordered');
        }

        const eventActs = db.acts
          .filter(a => a.event_id === act.event_id)
          .sort((a, b) => a.order_no - b.order_no);
        const idx = eventActs.findIndex(a => a.act_id === actId);
        const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= eventActs.length || eventActs[swapIdx].status !== 'UPCOMING') {
          throw new Error('Cannot move act further in that direction');
        }

        const tmp = eventActs[idx].order_no;
        eventActs[idx].order_no = eventActs[swapIdx].order_no;
        eventActs[swapIdx].order_no = tmp;

        Engine.recalculateSchedule(db, act.event_id);
        this.addLog(db, act.event_id, actId, actor.name, 'ACT_REORDERED', 'Moved "' + act.title + '" ' + direction);
        this.saveDB(db);
      },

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
          act.elapsed_seconds = Engine.getLiveElapsedSeconds(act);
          act.last_resumed_at = null;
          act.status = 'HOLD';
          this.addLog(db, act.event_id, actId, actor.name, 'ACT_HELD', 'Placed "' + act.title + '" on HOLD');
        } else if (action === 'RESUME') {
          act.status = 'RUNNING';
          act.last_resumed_at = nowIso;
          this.addLog(db, act.event_id, actId, actor.name, 'ACT_RESUMED', 'Resumed "' + act.title + '"');
        } else if (action === 'FINISH') {
          act.elapsed_seconds = Engine.getLiveElapsedSeconds(act);
          act.last_resumed_at = null;
          act.status = 'FINISHED';
          act.actual_end = nowIso;
          this.addLog(db, act.event_id, actId, actor.name, 'ACT_FINISHED', 'Finished "' + act.title + '"');
        } else if (action === 'SKIP') {
          act.elapsed_seconds = Engine.getLiveElapsedSeconds(act);
          act.last_resumed_at = null;
          act.status = 'SKIPPED';
          this.addLog(db, act.event_id, actId, actor.name, 'ACT_SKIPPED', 'Skipped "' + act.title + '"');
        }

        Engine.recalculateSchedule(db, act.event_id);
        this.saveDB(db);
      },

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
    };

Store.loadDB = () => Store.db;
Store.saveDB = db => { Store.db = db; };
module.exports = { Store, Engine, buildInitialSeed };
