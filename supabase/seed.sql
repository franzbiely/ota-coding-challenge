-- Seed data for testing (run this after creating users in Supabase Auth)
-- Replace 'user-a-uuid' and 'user-b-uuid' with actual user IDs from auth.users

-- Sample posts for User A
INSERT INTO posts (user_id, platform, caption, thumbnail_url, likes, comments, shares, engagement_rate, posted_at)
VALUES
  ('user-a-uuid', 'Instagram', 'Beautiful sunset at the beach! 🌅', 'https://picsum.photos/400/400?random=1', 1250, 89, 45, 11.08, NOW() - INTERVAL '1 day'),
  ('user-a-uuid', 'Instagram', 'New product launch coming soon!', 'https://picsum.photos/400/400?random=2', 890, 67, 32, 7.92, NOW() - INTERVAL '2 days'),
  ('user-a-uuid', 'TikTok', 'Check out this amazing dance move!', 'https://picsum.photos/400/400?random=3', 3450, 234, 156, 30.72, NOW() - INTERVAL '3 days'),
  ('user-a-uuid', 'Instagram', 'Behind the scenes of our latest shoot', 'https://picsum.photos/400/400?random=4', 567, 34, 18, 4.95, NOW() - INTERVAL '5 days'),
  ('user-a-uuid', 'TikTok', 'Life hack you need to know!', 'https://picsum.photos/400/400?random=5', 2890, 198, 112, 26.67, NOW() - INTERVAL '7 days'),
  ('user-a-uuid', 'Instagram', 'Thank you for 10K followers!', 'https://picsum.photos/400/400?random=6', 2100, 145, 78, 18.55, NOW() - INTERVAL '10 days'),
  ('user-a-uuid', 'TikTok', 'POV: You just discovered this trend', 'https://picsum.photos/400/400?random=7', 4120, 289, 201, 36.44, NOW() - INTERVAL '12 days'),
  ('user-a-uuid', 'Instagram', 'Coffee and coding ☕', 'https://picsum.photos/400/400?random=8', 445, 28, 12, 3.87, NOW() - INTERVAL '15 days');

-- Sample posts for User B
INSERT INTO posts (user_id, platform, caption, thumbnail_url, likes, comments, shares, engagement_rate, posted_at)
VALUES
  ('user-b-uuid', 'Instagram', 'Weekend vibes! 🎉', 'https://picsum.photos/400/400?random=9', 980, 72, 38, 8.73, NOW() - INTERVAL '1 day'),
  ('user-b-uuid', 'TikTok', 'This will blow your mind!', 'https://picsum.photos/400/400?random=10', 2567, 189, 134, 25.67, NOW() - INTERVAL '2 days'),
  ('user-b-uuid', 'Instagram', 'New collection is live!', 'https://picsum.photos/400/400?random=11', 678, 45, 23, 6.65, NOW() - INTERVAL '4 days'),
  ('user-b-uuid', 'TikTok', 'Try not to laugh challenge', 'https://picsum.photos/400/400?random=12', 3890, 267, 189, 36.22, NOW() - INTERVAL '6 days'),
  ('user-b-uuid', 'Instagram', 'Morning routine essentials', 'https://picsum.photos/400/400?random=13', 523, 31, 15, 5.07, NOW() - INTERVAL '8 days'),
  ('user-b-uuid', 'TikTok', 'Quick recipe you need to try', 'https://picsum.photos/400/400?random=14', 3124, 223, 156, 31.24, NOW() - INTERVAL '11 days');

-- Sample daily_metrics for User A (last 30 days)
INSERT INTO daily_metrics (user_id, date, total_engagement, total_likes, total_comments, total_shares, post_count)
SELECT 
  'user-a-uuid',
  date,
  (random() * 5000 + 1000)::INTEGER,
  (random() * 4000 + 800)::INTEGER,
  (random() * 500 + 50)::INTEGER,
  (random() * 300 + 30)::INTEGER,
  (random() * 3 + 1)::INTEGER
FROM generate_series(
  CURRENT_DATE - INTERVAL '30 days',
  CURRENT_DATE,
  '1 day'::interval
) AS date
ON CONFLICT (user_id, date) DO NOTHING;

-- Sample daily_metrics for User B (last 30 days)
INSERT INTO daily_metrics (user_id, date, total_engagement, total_likes, total_comments, total_shares, post_count)
SELECT 
  'user-b-uuid',
  date,
  (random() * 4000 + 800)::INTEGER,
  (random() * 3000 + 600)::INTEGER,
  (random() * 400 + 40)::INTEGER,
  (random() * 250 + 25)::INTEGER,
  (random() * 2 + 1)::INTEGER
FROM generate_series(
  CURRENT_DATE - INTERVAL '30 days',
  CURRENT_DATE,
  '1 day'::interval
) AS date
ON CONFLICT (user_id, date) DO NOTHING;

