import { createClient } from '@supabase/supabase-js'
import { getEnv } from '../config/env.js'

// A per-request client can carry the caller's JWT so PostgreSQL RLS applies.
export function createSupabaseClient(accessToken) {
  const { supabaseUrl, supabaseAnonKey } = getEnv()
  if (!supabaseUrl || !supabaseAnonKey) return null

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
    ...(accessToken
      ? { global: { headers: { Authorization: `Bearer ${accessToken}` } } }
      : {}),
  })
}
