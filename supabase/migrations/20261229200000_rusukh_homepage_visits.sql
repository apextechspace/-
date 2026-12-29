create schema rusukh_metrics;
revoke all on schema rusukh_metrics from public, anon, authenticated;
create table rusukh_metrics.homepage (
 singleton boolean primary key default true check (singleton),
 total bigint not null default 0 check(total>=0),
 access_token uuid not null default gen_random_uuid()
);
alter table rusukh_metrics.homepage enable row level security;
revoke all on rusukh_metrics.homepage from public,anon,authenticated;
insert into rusukh_metrics.homepage default values;
create function public.rusukh_visits(p_token uuid,p_count boolean)
returns bigint language plpgsql security definer set search_path = '' as $$
declare n bigint;
begin
 if p_count then
  update rusukh_metrics.homepage set total=total+1 where access_token=p_token returning total into n;
 else
  select total into n from rusukh_metrics.homepage where access_token=p_token;
 end if;
 if n is null then raise insufficient_privilege; end if;
 return n;
end;
$$;
revoke all on function public.rusukh_visits(uuid,boolean) from public,anon,authenticated;
grant execute on function public.rusukh_visits(uuid,boolean) to anon;