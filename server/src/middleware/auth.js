import { createSupabaseClient } from '../lib/supabase.js'
import { HttpError } from './errors.js'

const applicationRoles = new Set(['ADMIN', 'USER', 'STORE_OWNER'])

export function createAuthenticateUser(clientFactory = createSupabaseClient) {
  return async function authenticateUser(req, res, next) {
    try {
      const authorization = req.get('authorization') || ''
      const match = authorization.match(/^Bearer\s+(.+)$/i)
      if (!match) throw new HttpError(401, 'Authentication required')

      const accessToken = match[1]
      const supabase = clientFactory(accessToken)
      if (!supabase) throw new HttpError(503, 'Authentication service is not configured')

      // Supabase validates the JWT and provides the authenticated identity.
      const { data, error } = await supabase.auth.getUser(accessToken)
      if (error || !data.user?.id) {
        throw new HttpError(401, 'Invalid or expired access token')
      }

      // Application authorization comes only from the database profile.
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .maybeSingle()

      if (profileError) {
        throw new HttpError(503, 'Unable to load application profile')
      }
      if (!profile) throw new HttpError(403, 'Application profile not found')
      if (!applicationRoles.has(profile.role)) {
        throw new HttpError(403, 'Application profile has an invalid role')
      }

      req.auth = { userId: data.user.id, email: data.user.email ?? null }
      req.profile = { role: profile.role }
      req.supabase = supabase
      next()
    } catch (error) {
      next(error)
    }
  }
}

export const authenticateUser = createAuthenticateUser()

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.auth?.userId) return next(new HttpError(401, 'Authentication required'))
    const role = req.profile?.role
    if (!applicationRoles.has(role)) {
      return next(new HttpError(403, 'Application profile has an invalid role'))
    }
    if (!allowedRoles.includes(role)) return next(new HttpError(403, 'Insufficient permissions'))
    next()
  }
}

export const requireAdmin = requireRole('ADMIN')
export const requireUser = requireRole('USER')
export const requireStoreOwner = requireRole('STORE_OWNER')

export function requireAnyRole(req, res, next) {
  return requireRole('ADMIN', 'USER', 'STORE_OWNER')(req, res, next)
}
