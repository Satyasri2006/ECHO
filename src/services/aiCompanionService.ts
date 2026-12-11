const configuredEndpoint =
  (import.meta.env.VITE_AI_COMPANION_ENDPOINT as string | undefined) || '/api/ai-companion';

export interface AICompanionStatus {
  endpoint: string;
  note: string;
}

export interface AISuggestionResult {
  ok: boolean;
  suggestion?: string;
  message?: string;
}

export const aiCompanionService = {
  getStatus(): AICompanionStatus {
    return {
      endpoint: configuredEndpoint,
      note: 'Powered server-side via Gemini when opted in. Your API key stays on Vercel—never in browser code.',
    };
  },

  async requestGentlePrompt(
    reflectionText: string,
    stateWords: string[] = [],
  ): Promise<AISuggestionResult> {
    try {
      const res = await fetch(configuredEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reflectionText, stateWords }),
      });

      const data = (await res.json()) as { suggestion?: string; error?: string };
      if (!res.ok || !data.suggestion) {
        return {
          ok: false,
          message:
            data.error ||
            'Optional Gemini companion is unavailable until GEMINI_API_KEY is added in Vercel.',
        };
      }
      return { ok: true, suggestion: data.suggestion };
    } catch {
      return {
        ok: false,
        message: 'Could not reach /api/ai-companion. In local dev, use `vercel dev` or deploy to Vercel with GEMINI_API_KEY.',
      };
    }
  },
};
