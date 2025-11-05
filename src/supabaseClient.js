
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cksktgzewpzommdkeerj.supabase.co'
const supabaseKey = process.env.SUPABASE_KEY
const supabase = createClient(supabaseUrl, supabaseKey)