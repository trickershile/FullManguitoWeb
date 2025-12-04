-- Insert sample customers
INSERT INTO customers (email, password_hash, name, phone, address) VALUES
('cliente1@example.com', 'cliente123', 'Juan Pérez', '+1234567890', 'Calle Principal 123, Ciudad'),
('cliente2@example.com', 'cliente123', 'María García', '+0987654321', 'Avenida Central 456, Ciudad'),
('cliente3@example.com', 'cliente123', 'Carlos Rodríguez', '+1122334455', 'Plaza Mayor 789, Ciudad');

-- Insert sample customer orders
INSERT INTO customer_orders (customer_id, order_number, total_amount, status, order_date, delivery_date) VALUES
((SELECT id FROM customers WHERE email = 'cliente1@example.com'), 'CUST-2024-001', 1299.99, 'delivered', NOW() - INTERVAL '30 days', NOW() - INTERVAL '25 days'),
((SELECT id FROM customers WHERE email = 'cliente1@example.com'), 'CUST-2024-002', 899.99, 'processing', NOW() - INTERVAL '15 days', NULL),
((SELECT id FROM customers WHERE email = 'cliente2@example.com'), 'CUST-2024-003', 499.98, 'pending', NOW() - INTERVAL '7 days', NULL),
((SELECT id FROM customers WHERE email = 'cliente2@example.com'), 'CUST-2024-004', 649.99, 'delivered', NOW() - INTERVAL '20 days', NOW() - INTERVAL '15 days'),
((SELECT id FROM customers WHERE email = 'cliente3@example.com'), 'CUST-2024-005', 1199.97, 'shipped', NOW() - INTERVAL '10 days', NULL);

-- Insert sample order items
INSERT INTO customer_order_items (order_id, product_id, quantity, unit_price) VALUES
((SELECT id FROM customer_orders WHERE order_number = 'CUST-2024-001'), (SELECT id FROM products WHERE name = 'Laptop Gaming Pro'), 1, 1299.99),
((SELECT id FROM customer_orders WHERE order_number = 'CUST-2024-002'), (SELECT id FROM products WHERE name = 'Smartphone X12'), 1, 899.99),
((SELECT id FROM customer_orders WHERE order_number = 'CUST-2024-003'), (SELECT id FROM products WHERE name = 'Auriculares Bluetooth'), 2, 199.99),
((SELECT id FROM customer_orders WHERE order_number = 'CUST-2024-004'), (SELECT id FROM products WHERE name = 'Tablet Pro 11'), 1, 649.99),
((SELECT id FROM customer_orders WHERE order_number = 'CUST-2024-005'), (SELECT id FROM products WHERE name = 'Smartwatch Fitness'), 3, 299.99);