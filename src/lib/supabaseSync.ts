import type { InstrumentId } from '../music/types';
import { supabase } from './supabase';

export interface CloudProfile {
  display_name: string;
  avatar_url: string | null;
  instrument_id: InstrumentId;
  language?: 'pt' | 'en' | 'es' | 'it';
}

export interface CloudSubscription {
  plano_id: 'anual' | 'vitalicio';
  status: 'ativo' | 'reembolsado' | 'cancelado' | 'expirado';
  data_final: string | null;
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
      .select('display_name, avatar_url, instrument_id, language')
      .eq('id', userId)
      .maybeSingle(),
    supabase.from('user_progress').select('item_key').eq('user_id', userId),
    supabase.from('user_favorites').select('item_key').eq('user_id', userId),
    supabase
      .from('user_plans')
      .select('plano_id, status, data_final')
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
          language: (profileRes.data.language as 'pt' | 'en' | 'es' | 'it') || 'pt',
        }
      : null,
    subscription: subRes.data
      ? {
          plano_id: subRes.data.plano_id as 'anual' | 'vitalicio',
          status: subRes.data.status as 'ativo' | 'reembolsado' | 'cancelado' | 'expirado',
          data_final: (subRes.data.data_final as string | null) ?? null,
        }
      : null,
    doneKeys: (progressRes.data ?? []).map((r) => r.item_key as string),
    favoriteKeys: (favRes.data ?? []).map((r) => r.item_key as string),
  };
}

const SESSION_TAG_KEY = 'soprolab_session_tag';

export function getOrCreateLocalSessionTag(forceNew = false): string {
  if (typeof window === 'undefined') return 'server';
  if (!forceNew) {
    const existing = localStorage.getItem(SESSION_TAG_KEY);
    if (existing) return existing;
  }
  const ua = navigator.userAgent || '';
  const device = /Android|iPhone|iPad|Mobile/i.test(ua) ? 'Dispositivo' : 'Computador';
  const rand =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const tag = `${device}:${rand}`;
  localStorage.setItem(SESSION_TAG_KEY, tag);
  return tag;
}

export async function claimSingleActiveSession(
  userId: string,
  forceNew = false
): Promise<string> {
  const tag = getOrCreateLocalSessionTag(forceNew);
  if (!supabase) return tag;

  await supabase.from('user_sessions').delete().eq('user_id', userId);
  await supabase.from('user_sessions').insert({
    user_id: userId,
    device_label: tag,
    last_seen_at: new Date().toISOString(),
  });
  return tag;
}

export async function isCurrentSessionStillActive(userId: string): Promise<boolean> {
  if (!supabase) return true;
  const localTag = localStorage.getItem(SESSION_TAG_KEY);
  if (!localTag) return true;

  const { data, error } = await supabase
    .from('user_sessions')
    .select('device_label')
    .eq('user_id', userId)
    .order('last_seen_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) return true;
  return data.device_label === localTag;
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
