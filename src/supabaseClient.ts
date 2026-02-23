import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || supabaseUrl.includes('BURAYA_')) {
    console.error("HATA: Supabase URL eksik veya gecersiz! Lutfen .env dosyasini kontrol edin.");
}

if (!supabaseAnonKey || supabaseAnonKey.includes('BURAYA_')) {
    console.error("HATA: Supabase Anon Key eksik veya gecersiz! Lutfen .env dosyasini kontrol edin.");
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');

