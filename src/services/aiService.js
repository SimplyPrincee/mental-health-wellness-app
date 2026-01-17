import { fallbackMessages } from './fallbackMessages'

// Replace with your actual key from Groq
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
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: "You are a supportive mental health companion. Keep responses short and calming." },
            { role: "user", content: prompt }
          ]
        })
      }
    )

    if (!response.ok) throw new Error("Network response was not ok");

    const result = await response.json()
    return result.choices[0].message.content

  } catch (error) {
    console.warn("AI API failed, using fallback:", error)
    // Pick a random message from our fallback list
    const randomIndex = Math.floor(Math.random() * fallbackMessages.length)
    return fallbackMessages[randomIndex]
  }
}