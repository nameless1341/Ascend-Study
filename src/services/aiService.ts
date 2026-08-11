import { SUPABASE_CONFIG } from './supabaseConfig';

/** A single prior turn in the conversation. */
export interface AiChatTurn {
  role: 'user' | 'model';
  text: string;
}

/**
 * Ascend AI service — port of lib/services/ai_service.dart.
 *
 * Calls the Supabase Edge Function at `/functions/v1/ai-chat`, which in
 * turn calls the Gemini API server-side so the key never ships in the
 * client. Throws `AiServiceException` on non-200 responses or function
 * errors.
 */
export async function aiAsk(
  prompt: string,
  history: AiChatTurn[] = [],
): Promise<string> {
  let res: Response;
  try {
    res = await fetch(SUPABASE_CONFIG.aiChatFunctionUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
        apikey: SUPABASE_CONFIG.anonKey,
      },
      body: JSON.stringify({
        message: prompt,
        history: history.map((t) => ({ role: t.role, text: t.text })),
      }),
    });
  } catch {
    throw new AiServiceException(
      `Ascend AI ist gerade nicht erreichbar. Prüfe, ob die Edge Function deployed ist und der GEMINI_API_KEY gesetzt wurde.`,
    );
  }

  if (!res.ok) {
    throw new AiServiceException(
      `Ascend AI ist gerade nicht erreichbar (${res.status}). ` +
        'Prüfe, ob die Edge Function deployed ist und der GEMINI_API_KEY gesetzt wurde.',
    );
  }

  const data: unknown = await res.json().catch(() => ({}));
  if (data && typeof data === 'object' && 'error' in data) {
    throw new AiServiceException(String((data as { error: unknown }).error));
  }
  const text = (data as { text?: unknown } | null)?.text;
  return typeof text === 'string' && text.length > 0
    ? text
    : 'Entschuldigung, ich konnte keine Antwort generieren.';
}

export class AiServiceException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AiServiceException';
  }
}
