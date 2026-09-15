CREATE TABLE public.score_events (
  id text PRIMARY KEY,
  user_id text NOT NULL,
  activity_id text NOT NULL,
  activity_name text NOT NULL,
  points integer NOT NULL CHECK (points >= 0),
  event_date timestamptz NOT NULL DEFAULT now(),
  type text NOT NULL CHECK (type IN ('quiz', 'photo', 'task', 'tie', 'shoe', 'manual')),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.score_events TO anon, authenticated;
GRANT ALL ON public.score_events TO service_role;
ALTER TABLE public.score_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view scores" ON public.score_events FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.party_photos (
  id text PRIMARY KEY,
  user_id text NOT NULL,
  user_name text NOT NULL,
  image_path text NOT NULL,
  event_date timestamptz NOT NULL DEFAULT now(),
  scored boolean NOT NULL DEFAULT false,
  points integer NOT NULL DEFAULT 0 CHECK (points >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.party_photos TO anon, authenticated;
GRANT ALL ON public.party_photos TO service_role;
ALTER TABLE public.party_photos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view photo records" ON public.party_photos FOR SELECT TO anon, authenticated USING (true);

CREATE INDEX score_events_user_date_idx ON public.score_events (user_id, event_date DESC);
CREATE INDEX score_events_date_idx ON public.score_events (event_date DESC);
CREATE INDEX party_photos_user_date_idx ON public.party_photos (user_id, event_date DESC);
CREATE INDEX party_photos_date_idx ON public.party_photos (event_date DESC);

ALTER PUBLICATION supabase_realtime ADD TABLE public.score_events;
ALTER PUBLICATION supabase_realtime ADD TABLE public.party_photos;