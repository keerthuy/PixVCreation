-- ============================================================================
-- Pix V Creations — Public (anon) Row-Level Security Policies
-- Safe & re-runnable. Run this in your Supabase SQL Editor.
-- ============================================================================

-- Ensure schema & table privileges are granted to anon
GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT ON public.projects, public.project_images, public.reviews, public.site_content TO anon;
GRANT INSERT ON public.inquiries, public.reviews TO anon;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon;

-- Ensure RLS is enabled on all public-facing tables
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- 1. projects: anon can SELECT only published projects
DROP POLICY IF EXISTS "anon_select_published_projects" ON public.projects;
CREATE POLICY "anon_select_published_projects"
  ON public.projects
  FOR SELECT
  TO anon
  USING (is_published = true);

-- 2. project_images: anon can SELECT only images belonging to published projects
DROP POLICY IF EXISTS "anon_select_published_project_images" ON public.project_images;
CREATE POLICY "anon_select_published_project_images"
  ON public.project_images
  FOR SELECT
  TO anon
  USING (
    EXISTS (
      SELECT 1
      FROM public.projects p
      WHERE p.id = project_images.project_id
        AND p.is_published = true
    )
  );

-- 3. reviews: anon can SELECT only reviews with status = 'showing'
DROP POLICY IF EXISTS "anon_select_showing_reviews" ON public.reviews;
CREATE POLICY "anon_select_showing_reviews"
  ON public.reviews
  FOR SELECT
  TO anon
  USING (status = 'showing');

-- 4. reviews: anon can INSERT only with status = 'waiting'
DROP POLICY IF EXISTS "anon_insert_waiting_reviews" ON public.reviews;
CREATE POLICY "anon_insert_waiting_reviews"
  ON public.reviews
  FOR INSERT
  TO anon
  WITH CHECK (status = 'waiting');

-- 5. site_content: anon can SELECT public site content
DROP POLICY IF EXISTS "anon_select_site_content" ON public.site_content;
CREATE POLICY "anon_select_site_content"
  ON public.site_content
  FOR SELECT
  TO anon
  USING (true);

-- 6. inquiries: anon can INSERT only with status = 'new' (no SELECT/UPDATE/DELETE)
DROP POLICY IF EXISTS "anon_insert_new_inquiries" ON public.inquiries;
CREATE POLICY "anon_insert_new_inquiries"
  ON public.inquiries
  FOR INSERT
  TO anon
  WITH CHECK (status = 'new');
