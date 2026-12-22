
create schema rusukh_private;
revoke all on schema rusukh_private from public, anon, authenticated;
grant usage on schema rusukh_private to authenticated;
create table public.rusukh_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 data jsonb not null check(jsonb_typeof(data)='object' and pg_column_size(data) <= 900000),
 updated_at timestamptz not null default now()
);
alter table public.rusukh_progress enable row level security;
revoke all on public.rusukh_progress from public,anon,authenticated;
grant select,insert,update on public.rusukh_progress to authenticated;
create policy progress_read on public.rusukh_progress for select to authenticated using ((select auth.uid())=user_id);
create policy progress_insert on public.rusukh_progress for insert to authenticated with check ((select auth.uid())=user_id);
create policy progress_update on public.rusukh_progress for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create table rusukh_private.circles (
 id uuid primary key default gen_random_uuid(),
 title text not null check(char_length(title) between 1 and 80),
 description text not null check(char_length(description)<=240),
 book_id text not null check(char_length(book_id) between 1 and 100),
 join_code text unique not null default upper(substr(replace(gen_random_uuid()::text,'-',''),1,8)),
 teacher_id uuid not null references auth.users(id) on delete cascade,
 teacher_name text not null,
 created_at timestamptz not null default now()
);
create table rusukh_private.members (
 circle_id uuid references rusukh_private.circles(id) on delete cascade,
 user_id uuid references auth.users(id) on delete cascade,
 display_name text not null, role text not null check(role in ('teacher','student')),
 xp integer not null check(xp between 0 and 1000000),
 streak integer not null check(streak between 0 and 10000),
 mastered integer not null check(mastered between 0 and 10000),
 joined_at timestamptz default now(),primary key(circle_id,user_id)
);
create index members_user_idx on rusukh_private.members(user_id);
create index circles_teacher_idx on rusukh_private.circles(teacher_id);
create table rusukh_private.announcements(
 id uuid primary key default gen_random_uuid(), circle_id uuid not null references rusukh_private.circles(id) on delete cascade,
 author_id uuid not null references auth.users(id) on delete cascade,author_name text not null,
 title text not null check(char_length(title) between 1 and 120),
 body text not null check(char_length(body) between 1 and 4000),
 stage_id text not null check(char_length(stage_id)<=160), created_at timestamptz default now()
);
create index announcements_circle_idx on rusukh_private.announcements(circle_id,created_at desc);
create index announcements_author_idx on rusukh_private.announcements(author_id);
create table rusukh_private.join_attempts (user_id uuid primary key references auth.users(id) on delete cascade,window_start timestamptz not null,attempts int not null);
alter table rusukh_private.circles enable row level security;
alter table rusukh_private.members enable row level security;
alter table rusukh_private.announcements enable row level security;
alter table rusukh_private.join_attempts enable row level security;
revoke all on all tables in schema rusukh_private from public,anon,authenticated;
create function rusukh_private.verified_uid() returns uuid language plpgsql stable security definer set search_path='' as $$
declare u uuid:=auth.uid();
begin
 if u is null or not exists(select 1 from auth.users where id=u and email_confirmed_at is not null and not is_anonymous) then raise exception 'Rusukh: Sign in with a verified email first.' using errcode='42501'; end if;
 return u;
end $$;
create function rusukh_private.user_name(u uuid) returns text language sql stable set search_path='' as $$
 select coalesce(nullif(left(trim(raw_user_meta_data->>'display_name'),80),''),'Student') from auth.users where id=u
$$;
create function rusukh_private.enrollment(p_circle uuid,p_user uuid) returns jsonb language sql stable set search_path='' as $$
 select jsonb_build_object('userId',m.user_id,'classroomId',c.id,'title',c.title,'bookId',c.book_id,'joinCode',c.join_code,'role',m.role) from rusukh_private.members m join rusukh_private.circles c on c.id=m.circle_id where c.id=p_circle and m.user_id=p_user
$$;

create function rusukh_private.enrollments() returns jsonb language plpgsql security definer set search_path='' as $$ declare u uuid:=rusukh_private.verified_uid(); begin return coalesce((select jsonb_agg(rusukh_private.enrollment(m.circle_id,u) order by m.joined_at desc) from rusukh_private.members m where user_id=u),'[]'::jsonb); end; $$;
create function public.rusukh_enrollments() returns jsonb language sql security invoker set search_path='' as $$ select rusukh_private.enrollments() $$;
revoke all on function public.rusukh_enrollments() from public,anon,authenticated;
grant execute on function public.rusukh_enrollments() to authenticated;

create function rusukh_private.create_circle(p_title text,p_description text,p_book text,p_xp int,p_streak int,p_mastered int) returns jsonb language plpgsql security definer set search_path='' as $$ declare u uuid:=rusukh_private.verified_uid(); c uuid; n text:=rusukh_private.user_name(u); begin perform pg_advisory_xact_lock(hashtextextended(u::text,0)); if (select count(*) from rusukh_private.circles where teacher_id=u)>=20 then raise exception 'Rusukh: Circle limit reached.'; end if; insert into rusukh_private.circles(title,description,book_id,teacher_id,teacher_name) values(trim(p_title),trim(p_description),p_book,u,n) returning id into c; insert into rusukh_private.members(circle_id,user_id,display_name,role,xp,streak,mastered) values(c,u,n,'teacher',p_xp,p_streak,p_mastered); return rusukh_private.enrollment(c,u); end; $$;
create function public.rusukh_create_circle(p_title text,p_description text,p_book text,p_xp int,p_streak int,p_mastered int) returns jsonb language sql security invoker set search_path='' as $$ select rusukh_private.create_circle(p_title,p_description,p_book,p_xp,p_streak,p_mastered) $$;
revoke all on function public.rusukh_create_circle(text,text,text,int,int,int) from public,anon,authenticated;
grant execute on function public.rusukh_create_circle(text,text,text,int,int,int) to authenticated;

create function rusukh_private.join_circle(p_code text,p_xp int,p_streak int,p_mastered int) returns jsonb language plpgsql security definer set search_path='' as $$ declare u uuid:=rusukh_private.verified_uid(); c uuid; a int; begin perform pg_advisory_xact_lock(hashtextextended(u::text,0)); insert into rusukh_private.join_attempts values(u,now(),1) on conflict(user_id) do update set attempts=case when rusukh_private.join_attempts.window_start<now()-interval '10 minutes' then 1 else rusukh_private.join_attempts.attempts+1 end,window_start=case when rusukh_private.join_attempts.window_start<now()-interval '10 minutes' then now() else rusukh_private.join_attempts.window_start end returning attempts into a; if a>12 then return null; end if; select id into c from rusukh_private.circles where join_code=upper(trim(p_code)) for update; if c is null then return null; end if; if exists(select 1 from rusukh_private.members where circle_id=c and user_id=u) then return rusukh_private.enrollment(c,u); end if; if (select count(*) from rusukh_private.members where user_id=u)>=30 or (select count(*) from rusukh_private.members where circle_id=c)>=100 then return null; end if; insert into rusukh_private.members(circle_id,user_id,display_name,role,xp,streak,mastered) values(c,u,rusukh_private.user_name(u),'student',p_xp,p_streak,p_mastered); return rusukh_private.enrollment(c,u); end; $$;
create function public.rusukh_join_circle(p_code text,p_xp int,p_streak int,p_mastered int) returns jsonb language sql security invoker set search_path='' as $$ select rusukh_private.join_circle(p_code,p_xp,p_streak,p_mastered) $$;
revoke all on function public.rusukh_join_circle(text,int,int,int) from public,anon,authenticated;
grant execute on function public.rusukh_join_circle(text,int,int,int) to authenticated;

create function rusukh_private.snapshot(p_xp int,p_streak int,p_mastered int) returns void language plpgsql security definer set search_path='' as $$ declare u uuid:=rusukh_private.verified_uid(); begin update rusukh_private.members set xp=p_xp,streak=p_streak,mastered=p_mastered,display_name=rusukh_private.user_name(u) where user_id=u; end; $$;
create function public.rusukh_snapshot(p_xp int,p_streak int,p_mastered int) returns void language sql security invoker set search_path='' as $$ select rusukh_private.snapshot(p_xp,p_streak,p_mastered) $$;
revoke all on function public.rusukh_snapshot(int,int,int) from public,anon,authenticated;
grant execute on function public.rusukh_snapshot(int,int,int) to authenticated;

create function rusukh_private.leave_circle(p_circle uuid) returns void language plpgsql security definer set search_path='' as $$ declare u uuid:=rusukh_private.verified_uid(); begin delete from rusukh_private.members where circle_id=p_circle and user_id=u and role='student'; end; $$;
create function public.rusukh_leave_circle(p_circle uuid) returns void language sql security invoker set search_path='' as $$ select rusukh_private.leave_circle(p_circle) $$;
revoke all on function public.rusukh_leave_circle(uuid) from public,anon,authenticated;
grant execute on function public.rusukh_leave_circle(uuid) to authenticated;

create function rusukh_private.circle_detail(p_circle uuid) returns jsonb language plpgsql security definer set search_path='' as $$ declare u uuid:=rusukh_private.verified_uid(); begin if not exists(select 1 from rusukh_private.members where circle_id=p_circle and user_id=u) then raise exception 'Rusukh: You are not a member of this circle.' using errcode='42501'; end if; return (select jsonb_build_object('classroom',jsonb_build_object('id',id,'title',title,'description',description,'bookId',book_id,'joinCode',join_code,'teacherId',teacher_id,'teacherName',teacher_name,'memberCount',(select count(*) from rusukh_private.members where circle_id=p_circle)),'members',coalesce((select jsonb_agg(jsonb_build_object('userId',user_id,'classroomId',circle_id,'displayName',display_name,'role',role,'totalXp',xp,'streakDays',streak,'masteredCount',mastered) order by joined_at) from rusukh_private.members where circle_id=p_circle),'[]'::jsonb),'announcements',coalesce((select jsonb_agg(jsonb_build_object('id',a.id,'classroomId',a.circle_id,'authorId',a.author_id,'authorName',a.author_name,'title',a.title,'body',a.body,'stageId',a.stage_id,'createdAtMs',extract(epoch from a.created_at)*1000) order by a.created_at desc) from (select * from rusukh_private.announcements where circle_id=p_circle order by created_at desc limit 30) a),'[]'::jsonb)) from rusukh_private.circles where id=p_circle); end; $$;
create function public.rusukh_circle_detail(p_circle uuid) returns jsonb language sql security invoker set search_path='' as $$ select rusukh_private.circle_detail(p_circle) $$;
revoke all on function public.rusukh_circle_detail(uuid) from public,anon,authenticated;
grant execute on function public.rusukh_circle_detail(uuid) to authenticated;

create function rusukh_private.announce(p_circle uuid,p_title text,p_body text,p_stage text) returns void language plpgsql security definer set search_path='' as $$ declare u uuid:=rusukh_private.verified_uid(); begin if not exists(select 1 from rusukh_private.circles where id=p_circle and teacher_id=u) then raise exception 'Rusukh: Only the teacher may post announcements.' using errcode='42501'; end if; if (select count(*) from rusukh_private.announcements where circle_id=p_circle)>=300 then raise exception 'Rusukh: Announcement limit reached.'; end if; insert into rusukh_private.announcements(circle_id,author_id,author_name,title,body,stage_id) values(p_circle,u,rusukh_private.user_name(u),trim(p_title),trim(p_body),p_stage); end; $$;
create function public.rusukh_announce(p_circle uuid,p_title text,p_body text,p_stage text) returns void language sql security invoker set search_path='' as $$ select rusukh_private.announce(p_circle,p_title,p_body,p_stage) $$;
revoke all on function public.rusukh_announce(uuid,text,text,text) from public,anon,authenticated;
grant execute on function public.rusukh_announce(uuid,text,text,text) to authenticated;

create function rusukh_private.remove_announcement(p_circle uuid,p_announcement uuid) returns void language plpgsql security definer set search_path='' as $$ declare u uuid:=rusukh_private.verified_uid(); begin if not exists(select 1 from rusukh_private.circles where id=p_circle and teacher_id=u) then raise exception 'Rusukh: Only the teacher may remove announcements.' using errcode='42501'; end if; delete from rusukh_private.announcements where circle_id=p_circle and id=p_announcement; end; $$;
create function public.rusukh_remove_announcement(p_circle uuid,p_announcement uuid) returns void language sql security invoker set search_path='' as $$ select rusukh_private.remove_announcement(p_circle,p_announcement) $$;
revoke all on function public.rusukh_remove_announcement(uuid,uuid) from public,anon,authenticated;
grant execute on function public.rusukh_remove_announcement(uuid,uuid) to authenticated;

revoke all on all functions in schema rusukh_private from public,anon,authenticated;
grant execute on function rusukh_private.enrollments() to authenticated;
grant execute on function rusukh_private.create_circle(text,text,text,int,int,int) to authenticated;
grant execute on function rusukh_private.join_circle(text,int,int,int) to authenticated;
grant execute on function rusukh_private.snapshot(int,int,int) to authenticated;
grant execute on function rusukh_private.leave_circle(uuid) to authenticated;
grant execute on function rusukh_private.circle_detail(uuid) to authenticated;
grant execute on function rusukh_private.announce(uuid,text,text,text) to authenticated;
grant execute on function rusukh_private.remove_announcement(uuid,uuid) to authenticated;
