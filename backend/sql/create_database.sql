-- Run once as the MySQL root (or another admin) user:
--   mysql -u root -p < sql/create_database.sql
--
-- 1. Edit the password below BEFORE running. Use the same value in backend/.env.
-- 2. This creates the database, a dedicated least-privilege user, and nothing else.
--    Django creates the tables itself when you run "python manage.py migrate".

CREATE DATABASE IF NOT EXISTS ganesh_portfolio
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'portfolio_user'@'localhost'
  IDENTIFIED BY 'CHANGE_ME_TO_A_STRONG_PASSWORD';

GRANT ALL PRIVILEGES ON ganesh_portfolio.* TO 'portfolio_user'@'localhost';

-- Needed only if you want to run "python manage.py test" against MySQL:
-- Django creates and drops a separate database called test_ganesh_portfolio.
GRANT ALL PRIVILEGES ON `test\_ganesh\_portfolio`.* TO 'portfolio_user'@'localhost';

FLUSH PRIVILEGES;
