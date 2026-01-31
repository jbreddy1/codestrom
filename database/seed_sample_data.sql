-- Seed sample clubs and events (paid and unpaid). Run in Supabase SQL Editor after schema.
-- Optional: Run migrations 001 and 002 first if your tables already existed.

-- Insert sample clubs (lead_id NULL so any coordinator can manage; or set to your user id)
INSERT INTO clubs (name, description) VALUES
  ('Tech & Coding Club', 'Learn programming, hackathons, and open source.'),
  ('Arts & Culture Society', 'Theater, music, and visual arts events.'),
  ('Sports & Wellness Club', 'Fitness, intramurals, and outdoor activities.')
;

-- Insert upcoming events (mix paid and unpaid). Run after clubs exist.
INSERT INTO events (title, description, date, venue, capacity, club_id, status, is_paid, price)
SELECT 'Intro to Web Dev Workshop', 'Hands-on HTML, CSS, and JavaScript.', NOW() + INTERVAL '7 days', 'Room 101', 40, id, 'approved', false, 0 FROM clubs WHERE name = 'Tech & Coding Club' LIMIT 1;
INSERT INTO events (title, description, date, venue, capacity, club_id, status, is_paid, price)
SELECT 'Hackathon 2025', '24-hour coding competition with prizes.', NOW() + INTERVAL '14 days', 'Main Hall', 100, id, 'approved', false, 0 FROM clubs WHERE name = 'Tech & Coding Club' LIMIT 1;
INSERT INTO events (title, description, date, venue, capacity, club_id, status, is_paid, price)
SELECT 'Concert Night', 'Live band and open mic.', NOW() + INTERVAL '10 days', 'Auditorium', 200, id, 'approved', true, 15.00 FROM clubs WHERE name = 'Arts & Culture Society' LIMIT 1;
INSERT INTO events (title, description, date, venue, capacity, club_id, status, is_paid, price)
SELECT 'Photography Exhibition', 'Student photo gallery and critique.', NOW() + INTERVAL '5 days', 'Gallery A', 60, id, 'approved', false, 0 FROM clubs WHERE name = 'Arts & Culture Society' LIMIT 1;
INSERT INTO events (title, description, date, venue, capacity, club_id, status, is_paid, price)
SELECT 'Yoga & Mindfulness', 'Free weekly yoga session.', NOW() + INTERVAL '3 days', 'Gym Studio', 30, id, 'approved', false, 0 FROM clubs WHERE name = 'Sports & Wellness Club' LIMIT 1;
INSERT INTO events (title, description, date, venue, capacity, club_id, status, is_paid, price)
SELECT '5K Run Registration', 'Campus 5K run. T-shirt included.', NOW() + INTERVAL '21 days', 'Campus Track', 150, id, 'approved', true, 10.00 FROM clubs WHERE name = 'Sports & Wellness Club' LIMIT 1;
INSERT INTO events (title, description, date, venue, capacity, club_id, status, is_paid, price)
SELECT 'Startup Pitch Night', 'Pitch your idea to judges.', NOW() + INTERVAL '12 days', 'Room 205', 50, id, 'approved', false, 0 FROM clubs WHERE name = 'Tech & Coding Club' LIMIT 1;
INSERT INTO events (title, description, date, venue, capacity, club_id, status, is_paid, price)
SELECT 'Drama Workshop', 'Acting and stage skills.', NOW() + INTERVAL '8 days', 'Theater', 25, id, 'approved', true, 5.00 FROM clubs WHERE name = 'Arts & Culture Society' LIMIT 1;
