// Connection to Supabase (the publishable key is safe to use here)
const SUPABASE_URL = "https://ittefdcnivavlpqyuoov.supabase.co";
const SUPABASE_KEY = "sb_publishable_M8wgy2f7d7C_5bwsDu-cRg_wTqlyCvI";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
