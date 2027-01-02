DROP TABLE IF EXISTS updates, commissions, clients;
CREATE TABLE clients (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);
CREATE TABLE commissions (
  id SERIAL PRIMARY KEY,
  client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  build_type TEXT NOT NULL,
  description TEXT NOT NULL,
  budget INTEGER NOT NULL CHECK (budget >= 0)
);
CREATE TABLE updates (
  id SERIAL PRIMARY KEY,
  commission_id INTEGER NOT NULL REFERENCES commissions(id) ON DELETE CASCADE,
  note TEXT NOT NULL
);