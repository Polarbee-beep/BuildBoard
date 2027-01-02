INSERT INTO clients (name, email) VALUES
  ('Alex', 'alex@example.com'), ('Dana', 'dana@example.com'), ('Timur', 'timur@example.com');
INSERT INTO commissions (client_id, title, build_type, description, budget, status) VALUES
  (1, 'Medieval castle', 'Medieval', 'A small castle build', 100, 'Pending'),
  (1, 'Harbor town', 'Fantasy', 'Docks, shops and a lighthouse', 250, 'In progress'),
  (2, 'Modern villa', 'Modern', 'Two floors with a pool', 80, 'Completed');
INSERT INTO updates (commission_id, note, progress) VALUES
  (2, 'Terrain finished', 30), (2, 'Lighthouse built', 60), (3, 'Delivered', 100);