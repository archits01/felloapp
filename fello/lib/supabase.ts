import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ulbskclugdenxkjveojd.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVsYnNrY2x1Z2RlbnhranZlb2pkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MzU0MzMsImV4cCI6MjA3MjExMTQzM30.28SfpB_q05Na2iZYn71g4HavXKmBl_vD5iggTZTSrTc'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})