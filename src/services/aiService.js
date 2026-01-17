import { fallbackMessages } from './fallbackMessages'

// ⚠️ API Key is active
const API_KEY = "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" 

export async function getAiMessage(prompt) {
  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant", // Mas mabilis at bago na model
          messages: [
            { 
              role: "system", 
              content: "You are a supportive mental health companion. You must ALWAYS respond in Tagalog or Taglish. Be very empathetic, kind, and encouraging. Keep your responses short (2-3 sentences max) to fit in a chat bubble." 
            },
            { role: "user", content: prompt }
          ],
          temperature: 0.7, // Para mas maging "natural" ang pananalita
          max_tokens: 150
        })
      }
    )

    const result = await response.json()

    if (result.choices && result.choices[0]?.message?.content) {
      return result.choices[0].message.content
    }

    throw new Error("Invalid AI response")

  } catch (error) {
    console.warn("AI API failed, using fallback:", error)

    // Random fallback sa Tagalog kung sakaling mag-error ang internet
    const random = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]

    return random
  }
}