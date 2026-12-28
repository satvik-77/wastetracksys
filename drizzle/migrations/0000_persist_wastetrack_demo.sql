CREATE TABLE public.wt_pickups (
  id text PRIMARY KEY,
  location_id text NOT NULL,
  location text NOT NULL,
  zone text NOT NULL,
  collection_date text NOT NULL,
  time_window text NOT NULL,
  vehicle text NOT NULL,
  status text NOT NULL CHECK (status IN ('Scheduled', 'Verified', 'Pending verification', 'Potentially missed', 'Escalated', 'Resolved')),
  verified_at text,
  evidence text
);

CREATE TABLE public.wt_citizen_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  location_id text NOT NULL,
  location text NOT NULL,
  description text NOT NULL CHECK (char_length(btrim(description)) >= 10),
  status text NOT NULL DEFAULT 'Pending verification' CHECK (status IN ('Scheduled', 'Verified', 'Pending verification', 'Potentially missed', 'Escalated', 'Resolved')),
  submitted_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.wt_cases (
  id text PRIMARY KEY,
  pickup_id text NOT NULL REFERENCES public.wt_pickups(id) ON DELETE RESTRICT,
  location text NOT NULL,
  reported_at text NOT NULL,
  status text NOT NULL CHECK (status IN ('Scheduled', 'Verified', 'Pending verification', 'Potentially missed', 'Escalated', 'Resolved')),
  assigned_to text,
  resolution_note text
);

CREATE TABLE public.wt_case_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id text NOT NULL REFERENCES public.wt_cases(id) ON DELETE CASCADE,
  ordinal integer NOT NULL,
  event_time text NOT NULL,
  label text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (case_id, ordinal)
);

CREATE INDEX wt_citizen_reports_submitted_idx ON public.wt_citizen_reports (submitted_at DESC, id);
CREATE INDEX wt_cases_pickup_id_idx ON public.wt_cases (pickup_id);
CREATE INDEX wt_case_events_case_order_idx ON public.wt_case_events (case_id, ordinal);

GRANT SELECT ON public.wt_pickups TO anon, authenticated;
GRANT UPDATE (status, verified_at, evidence) ON public.wt_pickups TO anon, authenticated;
GRANT SELECT, INSERT ON public.wt_citizen_reports TO anon, authenticated;
GRANT SELECT ON public.wt_cases TO anon, authenticated;
GRANT UPDATE (assigned_to, status, resolution_note) ON public.wt_cases TO anon, authenticated;
GRANT SELECT, INSERT (case_id, ordinal, event_time, label) ON public.wt_case_events TO anon, authenticated;
GRANT ALL ON public.wt_pickups, public.wt_citizen_reports, public.wt_cases, public.wt_case_events TO service_role;

ALTER TABLE public.wt_pickups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wt_citizen_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wt_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wt_case_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read shared demo pickups" ON public.wt_pickups FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can update shared demo pickups" ON public.wt_pickups FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Anyone can read shared demo reports" ON public.wt_citizen_reports FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can submit shared demo reports" ON public.wt_citizen_reports FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Anyone can read shared demo cases" ON public.wt_cases FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can update shared demo cases" ON public.wt_cases FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Anyone can read shared demo case events" ON public.wt_case_events FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can add shared demo case events" ON public.wt_case_events FOR INSERT TO anon, authenticated WITH CHECK (true);

INSERT INTO public.wt_pickups (id, location_id, location, zone, collection_date, time_window, vehicle, status, verified_at, evidence) VALUES
  ('PU-2601', 'LOC-014', 'Sector 7 · Market Road', 'Zone A', '12 MAR', '07:30 – 08:30', 'VH-02', 'Verified', '08:12', 'Staff confirmation · simulated location record'),
  ('PU-2602', 'LOC-021', 'Riverside Block C', 'Zone A', '12 MAR', '08:00 – 09:00', 'VH-02', 'Pending verification', NULL, NULL),
  ('PU-2603', 'LOC-033', 'Old Depot Lane', 'Zone B', '12 MAR', '09:15 – 10:15', 'VH-05', 'Potentially missed', NULL, NULL),
  ('PU-2604', 'LOC-047', 'North Industrial Gate', 'Zone B', '12 MAR', '10:30 – 11:30', 'VH-05', 'Scheduled', NULL, NULL);

INSERT INTO public.wt_cases (id, pickup_id, location, reported_at, status, assigned_to, resolution_note) VALUES
  ('CASE-0441', 'PU-2603', 'Old Depot Lane (LOC-033)', '11:02', 'Escalated', NULL, NULL),
  ('CASE-0440', 'PU-2602', 'Riverside Block C (LOC-021)', '09:20', 'Pending verification', NULL, NULL);

INSERT INTO public.wt_case_events (case_id, ordinal, event_time, label) VALUES
  ('CASE-0441', 1, '10:15', 'Expected collection window ended without verification'),
  ('CASE-0441', 2, '10:55', 'Flagged as potentially missed after grace period'),
  ('CASE-0441', 3, '11:02', 'Alert raised in demo workflow'),
  ('CASE-0441', 4, '11:32', 'Escalation threshold reached — supervisor review (simulated)'),
  ('CASE-0440', 1, '09:00', 'Expected collection window ended'),
  ('CASE-0440', 2, '09:20', 'Awaiting verification within grace period');

CREATE OR REPLACE FUNCTION public.wt_assign_demo_case(p_case_id text, p_event_time text)
RETURNS void
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  next_ordinal integer;
BEGIN
  UPDATE public.wt_cases
  SET assigned_to = 'Zone B supervisor (demo)'
  WHERE id = p_case_id AND status <> 'Resolved';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Case is not open or does not exist';
  END IF;

  SELECT COALESCE(MAX(ordinal), 0) + 1 INTO next_ordinal
  FROM public.wt_case_events WHERE case_id = p_case_id;
  INSERT INTO public.wt_case_events (case_id, ordinal, event_time, label)
  VALUES (p_case_id, next_ordinal, p_event_time, 'Case assigned to Zone B supervisor (demo)');
END;
$$;

CREATE OR REPLACE FUNCTION public.wt_resolve_demo_case(p_case_id text, p_event_time text, p_resolution_note text)
RETURNS void
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  next_ordinal integer;
BEGIN
  IF char_length(btrim(p_resolution_note)) < 10 THEN
    RAISE EXCEPTION 'A resolution note of at least 10 characters is required';
  END IF;

  UPDATE public.wt_cases
  SET status = 'Resolved', resolution_note = p_resolution_note
  WHERE id = p_case_id AND status <> 'Resolved';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Case is not open or does not exist';
  END IF;

  SELECT COALESCE(MAX(ordinal), 0) + 1 INTO next_ordinal
  FROM public.wt_case_events WHERE case_id = p_case_id;
  INSERT INTO public.wt_case_events (case_id, ordinal, event_time, label)
  VALUES (p_case_id, next_ordinal, p_event_time, 'Resolution recorded — case closed with traceable history (demo)');
END;
$$;

REVOKE ALL ON FUNCTION public.wt_assign_demo_case(text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.wt_resolve_demo_case(text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.wt_assign_demo_case(text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.wt_resolve_demo_case(text, text, text) TO anon, authenticated;