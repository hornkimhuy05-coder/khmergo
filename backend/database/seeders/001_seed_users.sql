-- Seed 001: Users
-- NOTE: Passwords are bcrypt hashes (salt 12). Regenerate before production use.
-- admin@khmergo.com / Admin@1234
-- user1@khmergo.com / User@1234
-- user2@khmergo.com / User@1234

INSERT INTO users (name, email, password, role) VALUES
(
  'Admin KhmerGo',
  'admin@khmergo.com',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtGqB0MsX1xOVOhTlbqAqRlqAyGq',
  'admin'
),
(
  'Sokha Chea',
  'user1@khmergo.com',
  '$2a$12$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
  'user'
),
(
  'Dara Pich',
  'user2@khmergo.com',
  '$2a$12$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
  'user'
);
