import { supabase, Translation } from './supabase';

export async function saveTranslation(
  inputType: 'video' | 'text',
  inputText: string,
  outputType: 'text' | 'video',
  sessionId: string
) {
  const { data, error } = await supabase
    .from('translations')
    .insert({
      input_type: inputType,
      input_text: inputText,
      output_type: outputType,
      session_id: sessionId,
    })
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function getTranslationHistory(sessionId: string): Promise<Translation[]> {
  const { data, error } = await supabase
    .from('translations')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data || [];
}

export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
