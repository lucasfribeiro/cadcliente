import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://eigppivgfncvqvzowvxq.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpZ3BwaXZnZm5jdnF2em93dnhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ3NjM2NjksImV4cCI6MjA3MDMzOTY2OX0.qttneR07N2cBeIVAdLLJ6YRz1HfZtJXW9Zf9rhc6Wrg'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)