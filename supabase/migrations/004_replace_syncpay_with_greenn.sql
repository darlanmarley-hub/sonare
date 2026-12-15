-- Replace syncpay references with greenn on live database

do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'user_plans'
      and column_name = 'syncpay_transaction_id'
  ) then
    alter table public.user_plans
      rename column syncpay_transaction_id to greenn_transaction_id;
  end if;
end $$;

drop index if exists public.user_plans_syncpay_tx_idx;

create index if not exists user_plans_greenn_tx_idx
  on public.user_plans (greenn_transaction_id)
  where greenn_transaction_id is not null;

alter table public.webhook_raw_events
  alter column provider set default 'greenn';
