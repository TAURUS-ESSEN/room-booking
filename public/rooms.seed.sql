insert into public.rooms (id, name, description, capacity, equipment, images, "hourlyRateCents", "isActive")
values
  ('10000000-0000-4000-8000-000000000001', 'Birch', 'A quiet room for one-to-one meetings and focused conversations.', 2, ARRAY['whiteboard']::text[], ARRAY['/rooms/birch/main.jpg', '/rooms/birch/view-1.jpg', '/rooms/birch/view-2.jpg']::text[], 1000, true),
  ('10000000-0000-4000-8000-000000000002', 'Maple', 'A bright meeting room for small team discussions.', 4, ARRAY['display', 'whiteboard']::text[], ARRAY['/rooms/maple/main.jpg', '/rooms/maple/view-1.jpg', '/rooms/maple/view-2.jpg']::text[], 1800, true),
  ('10000000-0000-4000-8000-000000000003', 'Cedar', 'A comfortable room equipped for hybrid meetings.', 6, ARRAY['display', 'video_conferencing', 'whiteboard']::text[], ARRAY['/rooms/cedar/main.jpg', '/rooms/cedar/view-1.jpg', '/rooms/cedar/view-2.jpg']::text[], 2500, true),
  ('10000000-0000-4000-8000-000000000004', 'Oak', 'A spacious room for presentations and project reviews.', 8, ARRAY['projector', 'whiteboard']::text[], ARRAY['/rooms/oak/main.jpg', '/rooms/oak/view-1.jpg', '/rooms/oak/view-2.jpg']::text[], 3200, true),
  ('10000000-0000-4000-8000-000000000005', 'Willow', 'An informal space for brainstorming and creative workshops.', 6, ARRAY['whiteboard']::text[], ARRAY['/rooms/willow/main.jpg', '/rooms/willow/view-1.jpg', '/rooms/willow/view-2.jpg']::text[], 2200, true),
  ('10000000-0000-4000-8000-000000000006', 'Pine', 'A compact room for interviews and remote calls.', 4, ARRAY['display', 'video_conferencing']::text[], ARRAY['/rooms/pine/main.jpg', '/rooms/pine/view-1.jpg', '/rooms/pine/view-2.jpg']::text[], 2000, true),
  ('10000000-0000-4000-8000-000000000007', 'Elm', 'A large conference room for team planning and client presentations.', 12, ARRAY['projector', 'video_conferencing', 'whiteboard']::text[], ARRAY['/rooms/elm/main.jpg', '/rooms/elm/view-1.jpg', '/rooms/elm/view-2.jpg']::text[], 4500, true),
  ('10000000-0000-4000-8000-000000000008', 'Aspen', 'A meeting room temporarily closed for maintenance.', 8, ARRAY['display', 'whiteboard']::text[], ARRAY[]::text[], 3000, false)
on conflict (id) do nothing
returning id, name;
