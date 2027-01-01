import { createMiddleware } from '@tanstack/react-start'


const lovableAuthModules = import.meta.glob('/src/integrations/lovable-client.ts')
const lovableAuthPresent = Boolean(lovableAuthModules['/src/integrations/lovable-client.ts'])

// Must be registered as a global `functionMiddleware` in `src/start.ts`; otherwise
// the browser never attaches the bearer token to serverFn RPCs.
export const attachSupabaseAuth = createMiddleware({ type: 'function' }).client(
  async ({ next }) => {
    // Wait for the same session provider before forwarding the first RPC.
    const { getAuth, getCloudAccessToken } = await import('../integrations/supabase/auth-factory')
    if (lovableAuthPresent) {
      // The cached Cloud token, without reading the session on every call: requireSupabaseAuth uses the cookie.
      const cloudToken = typeof window === 'undefined' ? null : await getCloudAccessToken()
      return next({ headers: cloudToken ? { Authorization: `Bearer ${cloudToken}` } : {} })
    }
    const auth = await getAuth()
    const { data } = await auth.getSession()
    const token = data.session?.access_token
    return next({
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
  },
)
