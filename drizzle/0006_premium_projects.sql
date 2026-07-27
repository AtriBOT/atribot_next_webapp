-- Migration: Add premium projects fields + project purchases table

ALTER TABLE projects ADD COLUMN youtube_video VARCHAR(500);
ALTER TABLE projects ADD COLUMN is_paid BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE projects ADD COLUMN price INTEGER NOT NULL DEFAULT 0;
ALTER TABLE projects ADD COLUMN lock_circuit_diagram BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE projects ADD COLUMN lock_source_code BOOLEAN NOT NULL DEFAULT TRUE;

CREATE TABLE project_purchases (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  buyer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  razorpay_order_id VARCHAR(255),
  razorpay_payment_id VARCHAR(255),
  razorpay_signature VARCHAR(255),
  amount INTEGER NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX project_purchases_project_idx ON project_purchases(project_id);
CREATE INDEX project_purchases_buyer_idx ON project_purchases(buyer_id);
CREATE INDEX project_purchases_status_idx ON project_purchases(status);
CREATE INDEX project_purchases_combined_idx ON project_purchases(project_id, buyer_id, status);
