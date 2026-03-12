import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database.sqlite');
const db = new Database(dbPath);

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    interest TEXT,
    location TEXT,
    status TEXT DEFAULT 'New',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS properties (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    location TEXT NOT NULL,
    price TEXT NOT NULL,
    status TEXT DEFAULT 'Active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed initial data if empty
const countLeads = db.prepare('SELECT COUNT(*) as count FROM leads').get() as { count: number };
if (countLeads.count === 0) {
  const insert = db.prepare('INSERT INTO leads (name, email, phone, interest, location, status) VALUES (?, ?, ?, ?, ?, ?)');
  insert.run('Rahim Uddin', 'rahim@example.com', '+44 7700 900077', 'Luxury Condo', 'London, UK', 'Hot');
  insert.run('Salma Begum', 'salma@example.com', '+1 212 555 1234', 'Commercial Space', 'New York, USA', 'Contacted');
  insert.run('Imran Khan', 'imran@example.com', '+971 50 123 4567', 'Eco-Resort Share', 'Dubai, UAE', 'New');
  insert.run('Tariq Ahmed', 'tariq@example.com', '+1 416 555 0198', 'Residential Plot', 'Toronto, CA', 'In Progress');
  insert.run('Farhana Ali', 'farhana@example.com', '+61 400 123 456', 'Hospitality Investment', 'Sydney, AUS', 'New');
}

const countProps = db.prepare('SELECT COUNT(*) as count FROM properties').get() as { count: number };
if (countProps.count === 0) {
  const insert = db.prepare('INSERT INTO properties (name, location, price, status) VALUES (?, ?, ?, ?)');
  insert.run('Sylhet Eco Villa', 'Sylhet', '৳ 4.5 Cr', 'Active');
  insert.run('Dhaka Tech Park', 'Dhaka', '৳ 12.0 Cr', 'Sold');
  insert.run('Cox Resort Share', "Cox's Bazar", '৳ 1.2 Cr', 'Active');
}

export default db;
