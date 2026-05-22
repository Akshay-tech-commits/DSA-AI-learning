-- DSA Mentor AI schema: profiles, progress, submissions, community

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE user_stats (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  solved_count INT NOT NULL DEFAULT 0,
  total_submissions INT NOT NULL DEFAULT 0,
  success_rate INT NOT NULL DEFAULT 0,
  weak_topics TEXT[] NOT NULL DEFAULT ARRAY['Recursion', 'Dynamic Programming'],
  strong_topics TEXT[] NOT NULL DEFAULT ARRAY['Arrays', 'Stacks'],
  streak INT NOT NULL DEFAULT 1,
  coins INT NOT NULL DEFAULT 100,
  badges TEXT[] NOT NULL DEFAULT ARRAY['Novice Scholar'],
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  problem_id INT NOT NULL,
  language TEXT NOT NULL,
  code TEXT NOT NULL,
  status TEXT NOT NULL,
  execution_time TEXT,
  error TEXT,
  topic TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX submissions_user_id_idx ON submissions(user_id);
CREATE INDEX submissions_problem_id_idx ON submissions(problem_id);

CREATE TABLE discussions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  author TEXT NOT NULL,
  problem_id INT,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  likes INT NOT NULL DEFAULT 0,
  tags TEXT[] NOT NULL DEFAULT ARRAY['General'],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE discussion_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  discussion_id UUID NOT NULL REFERENCES discussions(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  author TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX discussion_comments_discussion_id_idx ON discussion_comments(discussion_id);

-- RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE discussions ENABLE ROW LEVEL SECURITY;
ALTER TABLE discussion_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_select_own" ON profiles FOR SELECT TO authenticated USING (id = auth.uid());
CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT TO authenticated WITH CHECK (id = auth.uid());
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE TO authenticated USING (id = auth.uid()) WITH CHECK (id = auth.uid());

CREATE POLICY "user_stats_select_own" ON user_stats FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "user_stats_insert_own" ON user_stats FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "user_stats_update_own" ON user_stats FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

CREATE POLICY "submissions_select_own" ON submissions FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "submissions_insert_own" ON submissions FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

CREATE POLICY "discussions_select_all" ON discussions FOR SELECT USING (true);
CREATE POLICY "discussions_insert_auth" ON discussions FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "discussions_update_auth" ON discussions FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

CREATE POLICY "comments_select_all" ON discussion_comments FOR SELECT USING (true);
CREATE POLICY "comments_insert_auth" ON discussion_comments FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

-- Seed welcome discussion (visible to all)
INSERT INTO discussions (author, title, content, likes, tags, created_at)
VALUES (
  'CodeMaster99',
  'O(N) solutions versus O(N log N) sorted approaches',
  'Which option performs better on enormous randomized bounds up to 10^5 in standard runtimes? Is hash map overhead significant?',
  12,
  ARRAY['Arrays', 'Performance'],
  '2026-05-22T02:00:00Z'::timestamptz
);

INSERT INTO discussion_comments (discussion_id, author, content, created_at)
SELECT d.id, 'CoachAria',
  'Great question! Often, hash maps take O(1) average time but O(N) auxiliary space, whereas sorting takes O(N log N) with O(1) space if done in place. In interviews, O(N) hash map is generally preferred.',
  '2026-05-22T02:15:00Z'::timestamptz
FROM discussions d
WHERE d.title = 'O(N) solutions versus O(N log N) sorted approaches'
LIMIT 1;
