DROP TABLE IF EXISTS updates, commissions, clients;

CREATE TABLE clients (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(trim(name)) >= 2),
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE commissions (
  id SERIAL PRIMARY KEY,
  client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  build_type TEXT NOT NULL,
  description TEXT NOT NULL,
  budget NUMERIC(10,2) NOT NULL CHECK (budget >= 0),
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending','In progress','Completed'))
);

CREATE TABLE updates (
  id SERIAL PRIMARY KEY,
  commission_id INTEGER NOT NULL REFERENCES commissions(id) ON DELETE CASCADE,
  note TEXT NOT NULL,
  progress INTEGER NOT NULL CHECK (progress BETWEEN 0 AND 100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);