-- Disable RLS on tables to modify permissions
ALTER TABLE public.articles DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.products DISABLE ROW LEVEL SECURITY;

-- Remove all existing policies
DROP POLICY IF EXISTS "Allow public read access" ON public.articles;
DROP POLICY IF EXISTS "Allow public read access" ON public.products;

-- Revoke all permissions from anon and authenticated roles
REVOKE ALL PRIVILEGES ON TABLE public.articles FROM anon, authenticated, public;
REVOKE ALL PRIVILEGES ON TABLE public.products FROM anon, authenticated, public;
REVOKE ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated, public;

-- Grant read-only access to anon and authenticated roles
GRANT SELECT ON TABLE public.articles TO anon, authenticated, public;
GRANT SELECT ON TABLE public.products TO anon, authenticated, public;

-- Create read-only policies
CREATE POLICY "Allow public read access" 
ON public.articles 
FOR SELECT 
TO public 
USING (true);

CREATE POLICY "Allow public read access" 
ON public.products 
FOR SELECT 
TO public 
USING (true);

-- Enable RLS on tables
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Verify the changes
SELECT 
    table_name,
    row_security
FROM 
    information_schema.role_table_grants
WHERE 
    table_schema = 'public'
    AND table_name IN ('articles', 'products')
    AND grantee IN ('anon', 'authenticated', 'public');
