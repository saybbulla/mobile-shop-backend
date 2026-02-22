-- 1) Create the unified products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  brand VARCHAR(255) NOT NULL,
  actualprice INT NOT NULL DEFAULT 0,
  offerprice INT NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 0,
  description LONGTEXT,
  image LONGTEXT,
  category VARCHAR(50) NOT NULL
);

-- 2) Copy data from old category tables into products
INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category)
SELECT name, brand, actualprice, offerprice, stock, description, image, 'mobile' FROM mobile;

INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category)
SELECT name, brand, actualprice, offerprice, stock, description, image, 'offermobile' FROM offermobile;

INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category)
SELECT name, brand, actualprice, offerprice, stock, description, image, 'laptop' FROM laptop;

INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category)
SELECT name, brand, actualprice, offerprice, stock, description, image, 'drone' FROM drone;

INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category)
SELECT name, brand, actualprice, offerprice, stock, description, image, 'gamingconsole' FROM gamingconsole;

INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category)
SELECT name, brand, actualprice, offerprice, stock, description, image, 'headphones' FROM headphones;

INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category)
SELECT name, brand, actualprice, offerprice, stock, description, image, 'monitor' FROM monitor;

INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category)
SELECT name, brand, actualprice, offerprice, stock, description, image, 'perfume' FROM perfume;

INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category)
SELECT name, brand, actualprice, offerprice, stock, description, image, 'smartwatches' FROM smartwatches;

INSERT INTO products (name, brand, actualprice, offerprice, stock, description, image, category)
SELECT name, brand, actualprice, offerprice, stock, description, image, 'tablets' FROM tablets;

-- 3) Drop old category tables
DROP TABLE IF EXISTS mobile;
DROP TABLE IF EXISTS offermobile;
DROP TABLE IF EXISTS laptop;
DROP TABLE IF EXISTS drone;
DROP TABLE IF EXISTS gamingconsole;
DROP TABLE IF EXISTS headphones;
DROP TABLE IF EXISTS monitor;
DROP TABLE IF EXISTS perfume;
DROP TABLE IF EXISTS smartwatches;
DROP TABLE IF EXISTS tablets;
