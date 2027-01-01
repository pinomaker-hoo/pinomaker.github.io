CREATE TABLE messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  thread TEXT NOT NULL,
  request_id TEXT NOT NULL,
  name TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (thread, request_id)
);

CREATE INDEX messages_by_thread ON messages (thread, id DESC);

CREATE TABLE daily_visitors (
  day TEXT NOT NULL,
  browser_id TEXT NOT NULL,
  PRIMARY KEY (day, browser_id)
) WITHOUT ROWID;

CREATE TABLE daily_visit_counts (
  day TEXT PRIMARY KEY NOT NULL,
  count INTEGER NOT NULL
);

CREATE TABLE total_visit_count (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  count INTEGER NOT NULL
);

INSERT INTO total_visit_count (id, count) VALUES (1, 0);

CREATE TRIGGER count_daily_visitor AFTER INSERT ON daily_visitors
BEGIN
  INSERT INTO daily_visit_counts (day, count) VALUES (NEW.day, 1)
    ON CONFLICT (day) DO UPDATE SET count = count + 1;

  UPDATE total_visit_count SET count = count + 1 WHERE id = 1;
END;
