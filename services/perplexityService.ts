
import { Message, PerplexityModel } from '../types';

export const streamPerplexityResponse = async (
  messages: Message[],
  model: PerplexityModel,
  apiKey: string,
  options: { returnCitations: boolean; returnRelatedQuestions: boolean },
  onChunk: (text: string, citations?: string[]) => void,
  onComplete: () => void,
  onError: (error: string) => void
) => {
  if (!apiKey) {
    onError("Access Key Missing. Click the lock icon to authenticate.");
    return;
  }

  // Convert messages to Perplexity format
  const apiMessages = messages.map(m => ({
    role: m.role,
    content: m.content
  }));

  try {
    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: apiMessages,
        stream: true,
        return_citations: options.returnCitations,
        return_related_questions: options.returnRelatedQuestions,
        search_domain_filter: [], // Can be added later
        frequency_penalty: 1
      }),
    });

    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error?.message || 'Connection Failed');
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) throw new Error('No reader available');

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') {
            onComplete();
            return;
          }
          try {
            const json = JSON.parse(data);
            const content = json.choices[0]?.delta?.content || '';
            const citations = json.citations; // Perplexity sends full citation array on updates
            onChunk(content, citations);
          } catch (e) {
            // Ignore parse errors for partial chunks
          }
        }
      }
    }
    onComplete();
  } catch (error: any) {
    console.error("Perplexity API Error:", error);
    onError(error.message || "Unknown error occurred");
    onComplete();
  }
};
