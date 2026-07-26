import dotenv from 'dotenv';

dotenv.config();

function required(name, fallback) {
  const value = process.env[name] ?? fallback;
  return value;
}

export const env = {
  PORT: Number(required('PORT', 3000)),
  NODE_ENV: required('NODE_ENV', 'development'),
  CLIENT_ORIGIN: required('CLIENT_ORIGIN', 'http://localhost:5173'),
  RATE_LIMIT_WINDOW_MS: Number(required('RATE_LIMIT_WINDOW_MS', 60000)),
  RATE_LIMIT_MAX_REQUESTS: Number(required('RATE_LIMIT_MAX_REQUESTS', 100)),
  // Supabase variables are read but intentionally unused until Milestone 2
  // (Supabase Project Bootstrap) creates the actual project and client.
  SUPABASE_URL: required('SUPABASE_URL', ''),
  SUPABASE_ANON_KEY: required('SUPABASE_ANON_KEY', ''),
  SUPABASE_SERVICE_ROLE_KEY: required('SUPABASE_SERVICE_ROLE_KEY', '')
};
