/**
 * Supabase project configuration — port of lib/config/supabase_config.dart.
 *
 * `anonKey` is Supabase's public "anon" key — safe to ship in the client.
 * The Gemini API key is never embedded here; it lives as a secret on the
 * Edge Function itself.
 */
export const SUPABASE_CONFIG = {
  projectUrl: 'https://pqqjwlkqoktxzguihrfm.supabase.co',
  anonKey:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBxcWp3bGtxb2t0eHpndWlocmZtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYwMzMyMzAsImV4cCI6MjEwMTYwOTIzMH0.f0MWsGMi8Rx246rSz8IQ6R30IWMM3DstIol3Pqu2UZE',
  get aiChatFunctionUrl() {
    return `${this.projectUrl}/functions/v1/ai-chat`;
  },
} as const;
