import { createClient, type User as SupabaseUser } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const authEnabled = import.meta.env.VITE_SUPABASE_AUTH_READY !== 'false';
export const supabase = authEnabled && url && key ? createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'rusukh-auth-v1' },
}) : null;
export interface AccountUser { uid: string; displayName: string; email: string; }
export function accountUser(user: SupabaseUser): AccountUser {
  const name = typeof user.user_metadata?.display_name === 'string' ? user.user_metadata.display_name.trim() : '';
  return { uid: user.id, displayName: name.slice(0, 80) || 'Student', email: user.email || '' };
}
export function requireAccountClient() {
  if (!supabase) throw new Error('Student accounts are not available yet. You can still study without signing in.');
  return supabase;
}
export function accountError(error: unknown): string {
  const e = error as { code?: string; status?: number; message?: string };
  if (e?.code === 'invalid_credentials') return import.meta.env.VITE_SUPABASE_EMAIL_ENABLED === 'true' ? 'Check your email and password, or use Forgot password.' : 'Check your email and password. Password recovery is not yet available.';
  if (e?.code === 'email_not_confirmed') return import.meta.env.VITE_SUPABASE_EMAIL_ENABLED === 'true' ? 'Confirm your email using the link in your inbox, then sign in.' : 'This account requires confirmation, which is not available yet. You can continue as a guest.';
  if (e?.status === 429 || e?.code === 'over_email_send_rate_limit') return 'Too many attempts. Please wait a little and try again.';
  if (e?.code === 'weak_password') return 'Choose a stronger password with at least 10 characters.';
  if (e?.code === 'signup_disabled') return 'New account registration is temporarily unavailable.';
  return 'We could not complete that request. Check your connection and try again.';
}
