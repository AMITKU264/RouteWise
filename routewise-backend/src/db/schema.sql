CREATE TABLE IF NOT EXISTS stations (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('train', 'bus'))
);
CREATE TABLE IF NOT EXISTS trips (
  id INTEGER PRIMARY KEY,
  from_id INTEGER NOT NULL,
  to_id INTEGER NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('train', 'bus')),
  name TEXT NOT NULL,
  departure TEXT NOT NULL,
  arrival TEXT NOT NULL,
  cost INTEGER NOT NULL,
  FOREIGN KEY (from_id) REFERENCES stations(id),
  FOREIGN KEY (to_id) REFERENCES stations(id)
);
CREATE TABLE IF NOT EXISTS transfers (
  id INTEGER PRIMARY KEY,
  from_id INTEGER NOT NULL,
  to_id INTEGER NOT NULL,
  minutes INTEGER NOT NULL,
  cost INTEGER NOT NULL,
  FOREIGN KEY (from_id) REFERENCES stations(id),
  FOREIGN KEY (to_id) REFERENCES stations(id)
);