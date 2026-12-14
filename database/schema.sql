CREATE TABLE IF NOT EXISTS users(user_id INT PRIMARY KEY, name TEXT, email TEXT UNIQUE, password TEXT, role TEXT, department TEXT);
CREATE TABLE IF NOT EXISTS events(event_id INT PRIMARY KEY, title TEXT, event_date DATE, start_time TEXT, created_by INT);
CREATE TABLE IF NOT EXISTS acts(act_id INT PRIMARY KEY, event_id INT REFERENCES events, title TEXT, order_no INT, duration INT, buffer_time INT, status TEXT, estimated_start TIMESTAMPTZ, actual_start TIMESTAMPTZ, actual_end TIMESTAMPTZ, elapsed_seconds INT, last_resumed_at TIMESTAMPTZ);
CREATE TABLE IF NOT EXISTS assignments(assignment_id INT PRIMARY KEY, act_id INT, user_id INT, readiness TEXT);
CREATE TABLE IF NOT EXISTS cues(cue_id INT PRIMARY KEY, act_id INT, user_id INT, type TEXT, message TEXT, sent_at TIMESTAMPTZ, acknowledged_at TIMESTAMPTZ);
CREATE TABLE IF NOT EXISTS logs(log_id INT PRIMARY KEY, event_id INT, act_id INT, actor_name TEXT, action TEXT, details TEXT, created_at TIMESTAMPTZ);
CREATE TABLE IF NOT EXISTS counters(data JSONB);
