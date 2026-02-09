USE oud_hub_db;

ALTER TABLE orders
ADD COLUMN status VARCHAR(50) DEFAULT 'Pending';
