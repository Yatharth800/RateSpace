const defaultClientOrigin = 'http://localhost:5173'

export function getEnv() {
  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    port: Number.parseInt(process.env.PORT || '5000', 10),
    clientOrigins: (process.env.CLIENT_ORIGIN || defaultClientOrigin)
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
    supabaseUrl: process.env.SUPABASE_URL || '',
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
  }
}
