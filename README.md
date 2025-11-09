# Product Catalog API

A simple RESTful API for managing a product catalog.  
Supports **title**, **taxes**, **discount**, **ads**, **price**, **count**, and **category** with full CRUD and search functionality.

---

## Features
- Create, Read, Update, and Delete (CRUD) products.
- Search and filter by title, category, price range, or promoted status (ads).
- Apply discounts and calculate taxes.
- Retrieve counts and statistics.
- Pagination and sorting support.

---

## Data Model
```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category VARCHAR(100),
  price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  discount_percent NUMERIC(5,2) DEFAULT 0 CHECK (discount_percent >= 0),
  tax_percent NUMERIC(5,2) DEFAULT 0 CHECK (tax_percent >= 0),
  ads BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
