-- Create Sites table for the dashboard
CREATE TABLE IF NOT EXISTS public.sites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  zone TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('active', 'inactive', 'maintenance')),
  revenue DECIMAL(10,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.sites ENABLE ROW LEVEL SECURITY;

-- Create policies for CRUD operations
CREATE POLICY "Allow authenticated users to view sites" ON public.sites FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to insert sites" ON public.sites FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to update sites" ON public.sites FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to delete sites" ON public.sites FOR DELETE USING (auth.role() = 'authenticated');
