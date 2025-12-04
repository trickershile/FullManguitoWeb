-- Insert sample users
INSERT INTO users (email, password_hash, name, role, is_active) VALUES
('admin@example.com', 'admin123', 'Administrador Principal', 'admin', true),
('manager@example.com', 'manager123', 'Gerente de Ventas', 'manager', true),
('viewer@example.com', 'viewer123', 'Analista de Datos', 'viewer', true);

-- Insert sample products
INSERT INTO products (name, description, category, price, stock, image_url, is_active, created_by) VALUES
('Laptop Gaming Pro', 'Laptop de alto rendimiento para gaming', 'Electrónica', 1299.99, 15, 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Modern%20gaming%20laptop%20with%20RGB%20keyboard%20and%20sleek%20design%20on%20white%20background&image_size=square', true, (SELECT id FROM users WHERE email = 'admin@example.com')),
('Smartphone X12', 'Teléfono inteligente con cámara de 108MP', 'Electrónica', 899.99, 25, 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Modern%20smartphone%20with%20bezel%20less%20display%20and%20multiple%20cameras%20professional%20product%20shot&image_size=square', true, (SELECT id FROM users WHERE email = 'admin@example.com')),
('Auriculares Bluetooth', 'Auriculares inalámbricos con cancelación de ruido', 'Accesorios', 199.99, 50, 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Premium%20wireless%20headphones%20with%20noise%20cancellation%20sleek%20modern%20design&image_size=square', true, (SELECT id FROM users WHERE email = 'admin@example.com')),
('Tablet Pro 11', 'Tablet profesional con lápiz óptico', 'Electrónica', 649.99, 8, 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20tablet%20device%20with%20stylus%20pen%20modern%20sleek%20design&image_size=square', true, (SELECT id FROM users WHERE email = 'admin@example.com')),
('Smartwatch Fitness', 'Reloj inteligente para monitoreo de salud', 'Accesorios', 299.99, 30, 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Modern%20smartwatch%20with%20fitness%20tracking%20features%20sleek%20design&image_size=square', true, (SELECT id FROM users WHERE email = 'admin@example.com'));

-- Insert sample orders
INSERT INTO orders (user_id, order_number, status, total_amount, customer_info) VALUES
((SELECT id FROM users WHERE email = 'admin@example.com'), 'ORD-2024-001', 'delivered', 1299.99, '{"name": "Juan Pérez", "email": "juan@email.com", "phone": "+1234567890"}'),
((SELECT id FROM users WHERE email = 'manager@example.com'), 'ORD-2024-002', 'processing', 899.99, '{"name": "María García", "email": "maria@email.com", "phone": "+0987654321"}'),
((SELECT id FROM users WHERE email = 'admin@example.com'), 'ORD-2024-003', 'pending', 499.98, '{"name": "Carlos Rodríguez", "email": "carlos@email.com", "phone": "+1122334455"}'),
((SELECT id FROM users WHERE email = 'viewer@example.com'), 'ORD-2024-004', 'shipped', 649.99, '{"name": "Ana Martínez", "email": "ana@email.com", "phone": "+5566778899"}'),
((SELECT id FROM users WHERE email = 'admin@example.com'), 'ORD-2024-005', 'delivered', 1199.97, '{"name": "Pedro Sánchez", "email": "pedro@email.com", "phone": "+9988776655"}');