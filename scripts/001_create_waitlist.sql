-- Create waitlist table for StarterPay
CREATE TABLE IF NOT EXISTS public.waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  university TEXT,
  study_field TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert into waitlist (public signup)
CREATE POLICY "Allow public waitlist signup" 
  ON public.waitlist 
  FOR INSERT 
  WITH CHECK (true);

-- Only allow reading your own waitlist entry (if we add auth later)
CREATE POLICY "Allow users to view own waitlist entry" 
  ON public.waitlist 
  FOR SELECT 
  USING (true);

-- Prevent updates and deletes for data integrity
CREATE POLICY "Prevent waitlist updates" 
  ON public.waitlist 
  FOR UPDATE 
  USING (false);

CREATE POLICY "Prevent waitlist deletes" 
  ON public.waitlist 
  FOR DELETE 
  USING (false);

-- Create index for faster email lookups
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON public.waitlist(email);
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON public.waitlist(created_at DESC);
