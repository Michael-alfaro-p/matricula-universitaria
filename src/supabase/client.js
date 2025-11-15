import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://puoburqlicwccsjwdnfy.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB1b2J1cnFsaWN3Y2NzandkbmZ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4NDk1NjgsImV4cCI6MjA3NzQyNTU2OH0.7hYFwGtWUJ9TOCdIHVJZFbkHETelZ7XxAJpeHi541gI'

export const supabase = createClient(supabaseUrl, supabaseKey)
