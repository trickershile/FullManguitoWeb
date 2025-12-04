-- Seed additional demo customer
INSERT INTO users (email, password_hash, name, role)
VALUES ('cliente1@example.com','cliente123','Cliente 1','viewer')
ON CONFLICT (email) DO NOTHING;

