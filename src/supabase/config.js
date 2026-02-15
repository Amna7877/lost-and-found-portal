import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xrpwwwkgcmyyhcnwjapk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhycHd3d2tnY215eWhjbndqYXBrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEwNzg4OTEsImV4cCI6MjA4NjY1NDg5MX0.OXFZnTZzkWwed-UlcK-nD7dX3TVmXTQ6IizJ85lHiIg';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
