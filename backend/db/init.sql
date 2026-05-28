-- Database initialization for Campus Lost & Found Management System

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    fullname VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    student_id VARCHAR(50),
    password TEXT,
    role VARCHAR(20) DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS lost_items (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    item_name VARCHAR(100),
    category VARCHAR(50),
    description TEXT,
    location_lost VARCHAR(100),
    date_lost DATE,
    image_url TEXT,
    status VARCHAR(20) DEFAULT 'lost',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS found_items (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    item_name VARCHAR(100),
    category VARCHAR(50),
    description TEXT,
    location_found VARCHAR(100),
    date_found DATE,
    image_url TEXT,
    status VARCHAR(20) DEFAULT 'found',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS claims (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    found_item_id INTEGER REFERENCES found_items(id) ON DELETE CASCADE,
    proof_description TEXT,
    evidence_image TEXT,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Notifications table for in-app notifications
CREATE TABLE IF NOT EXISTS notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50),
    message TEXT,
    metadata JSONB,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ensure 'student_id' column exists on older schemas
ALTER TABLE users ADD COLUMN IF NOT EXISTS student_id VARCHAR(50);
