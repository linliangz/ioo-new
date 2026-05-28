/// <reference types="vite/client" />

/**
 * IOO Frontend Environment Variables
 *
 * These are injected by Vite at build time and available in browser code
 * via import.meta.env. Only public (non-secret) values belong here.
 *
 * NEVER put SUPABASE_SERVICE_ROLE_KEY in frontend env.
 */
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_IOO_API_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
