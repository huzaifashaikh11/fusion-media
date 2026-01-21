-- ============================================
-- CONTACTS TABLE - Contact form submissions store karne ke liye
-- ============================================
CREATE TABLE public.contacts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- ============================================
-- RLS ENABLE - Row Level Security on karo
-- ============================================
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;

-- ============================================
-- INSERT POLICY - Koi bhi contact form submit kar sakta he
-- ============================================
CREATE POLICY "Anyone can submit contact form"
ON public.contacts
FOR INSERT
WITH CHECK (true);

-- ============================================
-- SELECT POLICY - Sirf authenticated users (admin) dekh sakte hain
-- ============================================
CREATE POLICY "Only authenticated users can view contacts"
ON public.contacts
FOR SELECT
USING (auth.role() = 'authenticated');

-- ============================================
-- UPDATE POLICY - Sirf authenticated users update kar sakte hain
-- ============================================
CREATE POLICY "Only authenticated users can update contacts"
ON public.contacts
FOR UPDATE
USING (auth.role() = 'authenticated');

-- ============================================
-- TIMESTAMP TRIGGER - Updated_at auto update
-- ============================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_contacts_updated_at
BEFORE UPDATE ON public.contacts
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();