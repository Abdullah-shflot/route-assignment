-- Run as a MySQL administrator after starting assignment 4 (store_db).
-- 14. Create the user and grant SELECT, INSERT and UPDATE.
CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'StoreManager123!';
GRANT SELECT, INSERT, UPDATE ON store_db.* TO 'store_manager'@'localhost';
-- 15. Remove UPDATE permission.
REVOKE UPDATE ON store_db.* FROM 'store_manager'@'localhost';
-- 16. Allow DELETE on Sales only.
GRANT DELETE ON store_db.Sales TO 'store_manager'@'localhost';
SHOW GRANTS FOR 'store_manager'@'localhost';
