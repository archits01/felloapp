import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://fmfwcieyldajueeewyus.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZtZndjaWV5bGRhanVlZWV3eXVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MzI3ODgsImV4cCI6MjA3MjEwODc4OH0.ELoUKBQouabjc45yaAaAR09ohFenABz8QSOX_u-_EbQ'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})