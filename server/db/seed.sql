INSERT INTO clients (name, email) VALUES ('Alex', 'alex@example.com'), ('Dana', 'dana@example.com');
INSERT INTO commissions (client_id, title, build_type, description, budget) VALUES
  (1, 'Medieval castle', 'Medieval', 'A small castle build', 100),
  (2, 'Modern villa', 'Modern', 'Two floors with a pool', 80);
INSERT INTO updates (commission_id, note) VALUES (1, 'Walls finished'), (2, 'Pool added');