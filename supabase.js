
const SUPABASE_URL = "https://zzpbhlxwqsyulpiluwan.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_IxzH9ivDbA6iMR1Nb2LdTw_csBUqDVX";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

