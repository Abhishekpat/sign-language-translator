/*
  # Create Sign Language Translations Table

  1. New Tables
    - `translations`
      - `id` (uuid, primary key) - Unique identifier for each translation
      - `input_type` (text) - Type of input: 'video' or 'text'
      - `input_text` (text) - The recognized or input text
      - `output_type` (text) - Type of output: 'text' or 'video'
      - `created_at` (timestamptz) - Timestamp of translation
      - `session_id` (text) - Session identifier for grouping translations
      
  2. Security
    - Enable RLS on `translations` table
    - Add policy for anyone to insert translations (public app)
    - Add policy for anyone to read translations (public app)
    
  3. Notes
    - This is a public application for accessibility
    - No authentication required to maximize accessibility
    - Indexes added for performance on session queries
*/

CREATE TABLE IF NOT EXISTS translations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  input_type text NOT NULL CHECK (input_type IN ('video', 'text')),
  input_text text NOT NULL,
  output_type text NOT NULL CHECK (output_type IN ('text', 'video')),
  created_at timestamptz DEFAULT now(),
  session_id text NOT NULL
);

ALTER TABLE translations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert translations"
  ON translations
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can read translations"
  ON translations
  FOR SELECT
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_translations_session_id ON translations(session_id);
CREATE INDEX IF NOT EXISTS idx_translations_created_at ON translations(created_at DESC);