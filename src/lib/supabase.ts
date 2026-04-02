import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Asset {
  id: string
  model: string
  serial: string
  assigned_to: string | null
  status: 'available' | 'in_use' | 'maintenance'
  condition: 'new' | 'used' | 'damaged'
  created_at: string
  updated_at: string
}
