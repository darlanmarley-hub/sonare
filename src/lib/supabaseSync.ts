import type { InstrumentId } from '../music/types';
import { supabase } from './supabase';

export interface CloudProfile {
  display_name: string;
  avatar_url: string | null;
  instrument_id: InstrumentId;
}

export interface CloudSubscription {
  plan_type: 'annual' | 'lifetime';
  status: 'active' | 'refunded' | 'canceled' | 'expired';
  expires_at: string | null;
  refunded_at: string | null;
}

export interface CloudState {
  profile: CloudProfile | null;
  subscription: CloudSubscription | null;
  doneKeys: string[];
  favoriteKeys: string[];
}

export async function fetchCloudState(userId: string): Promise<CloudState | null> {
  if (!supabase) return null;

  const [profileRes, progressRes, favRes, subRes] = await Promise.all([
    supabase
      .from('profiles')
      .select('display_name, avatar_url, instrument_id')
      .eq('id', userId)
      .maybeSingle(),
    supabase.from('user_progress').select('item_key').eq('user_id', userId),
    supabase.from('user_favorites').select('item_key').eq('user_id', userId),
    supabase
      .from('user_subscriptions')
      .select('plan_type, status, expires_at, refunded_at')
      .eq('user_id', userId)
      .maybeSingle(),
  ]);

  if (profileRes.error && progressRes.error && favRes.error) {
    return null;
  }

  return {
    profile: profileRes.data
      ? {
          display_name: profileRes.data.display_name ?? 'Estudante',
          avatar_url: profileRes.data.avatar_url ?? null,
          instrument_id: (profileRes.data.instrument_id as InstrumentId) || 'clarinet',
        }
      : null,
    subscription: subRes.data
      ? {
          plan_type: subRes.data.plan_type as 'annual' | 'lifetime',
          status: subRes.data.status as 'active' | 'refunded' | 'canceled' | 'expired',
          expires_at: (subRes.data.expires_at as string | null) ?? null,
          refunded_at: (subRes.data.refunded_at as string | null) ?? null,
        }
      : null,
    doneKeys: (progressRes.data ?? []).map((r) => r.item_key as string),
    favoriteKeys: (favRes.data ?? []).map((r) => r.item_key as string),
  };
}

export async function upsertCloudProfile(
  userId: string,
  patch: Partial<CloudProfile>
): Promise<void> {
  if (!supabase) return;
  await supabase.from('profiles').upsert(
    {
      id: userId,
      ...patch,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );
}

export async function setCloudProgressItem(
  userId: string,
  itemKey: string,
  completed: boolean
): Promise<void> {
  if (!supabase) return;
  if (completed) {
    await supabase
      .from('user_progress')
      .upsert(
        { user_id: userId, item_key: itemKey },
        { onConflict: 'user_id,item_key' }
      );
  } else {
    await supabase
      .from('user_progress')
      .delete()
      .eq('user_id', userId)
      .eq('item_key', itemKey);
  }
}

export async function clearCloudProgress(userId: string): Promise<void> {
  if (!supabase) return;
  await supabase.from('user_progress').delete().eq('user_id', userId);
}

export async function setCloudFavoriteItem(
  userId: string,
  itemKey: string,
  favorited: boolean
): Promise<void> {
  if (!supabase) return;
  if (favorited) {
    await supabase
      .from('user_favorites')
      .upsert(
        { user_id: userId, item_key: itemKey },
        { onConflict: 'user_id,item_key' }
      );
  } else {
    await supabase
      .from('user_favorites')
      .delete()
      .eq('user_id', userId)
      .eq('item_key', itemKey);
  }
}

export async function mergeLocalIntoCloud(
  userId: string,
  localDone: string[],
  localFavs: string[]
): Promise<void> {
  if (!supabase) return;

  const ops: Promise<unknown>[] = [];
  if (localDone.length > 0) {
    ops.push(
      Promise.resolve(
        supabase.from('user_progress').upsert(
          localDone.map((item_key) => ({ user_id: userId, item_key })),
          { onConflict: 'user_id,item_key' }
        )
      )
    );
  }
  if (localFavs.length > 0) {
    ops.push(
      Promise.resolve(
        supabase.from('user_favorites').upsert(
          localFavs.map((item_key) => ({ user_id: userId, item_key })),
          { onConflict: 'user_id,item_key' }
        )
      )
    );
  }
  await Promise.all(ops);
}
