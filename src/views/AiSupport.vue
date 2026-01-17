<script setup>
import { ref, nextTick, computed } from 'vue'
import { getAiMessage } from '../services/aiService'
import { fallbackMessages } from '../services/fallbackMessages'

// --- State Management ---
const mood = ref("")
const loading = ref(false)
const chatWindow = ref(null)
const isOnlineMode = ref(true) 
const lastError = ref(false)

// History na may initial Tagalog/English greeting
const history = ref([
  { 
    role: 'bot', 
    text: "Kumusta? Ako ang iyong Wellness Guide. Nandito ako para makinig. Ano ang nararamdaman mo ngayon?", 
    reactions: [] 
  }
])

// Mood Categories (Tagalog)
const categories = [
  { label: 'Stressed', emoji: '😫', prompt: 'Sobrang stressed ako at pagod na.' },
  { label: 'Anxious', emoji: '😰', prompt: 'Kinakabahan ako at hindi ako mapakali.' },
  { label: 'Malungkot', emoji: '😢', prompt: 'Medyo malungkot ako ngayon.' },
  { label: 'Pagod', emoji: '😴', prompt: 'Wala akong energy at sobrang pagod.' }
]

// --- Logic ---
const scrollToBottom = async () => {
  await nextTick()
  if (chatWindow.value) {
    chatWindow.value.scrollTo({
      top: chatWindow.value.scrollHeight,
      behavior: 'smooth'
    })
  }
}

const addReaction = (index, emoji) => {
  if (!history.value[index].reactions) history.value[index].reactions = []
  if (!history.value[index].reactions.includes(emoji)) {
    history.value[index].reactions.push(emoji)
  }
}

const askAI = async (retryText = null) => {
  const textToSend = retryText || mood.value.trim()
  if (textToSend.length < 2) return

  if (!retryText) {
    history.value.push({ role: 'user', text: textToSend })
    mood.value = ""
  }
  
  loading.value = true
  lastError.value = false
  await scrollToBottom()

  let response;
  if (isOnlineMode.value) {
    try {
      // PROMPT IMPROVEMENT: Idagdag ang instruction na mag-Tagalog
      const tagalogPrompt = `The user says: "${textToSend}". 
      Please respond in Tagalog (or Taglish if natural). 
      Be very supportive, calm, and empathetic.`
      
      response = await getAiMessage(tagalogPrompt)
    } catch (e) {
      lastError.value = true
      response = "Pasensya na, nagkaroon ng error sa koneksyon. Gusto mo bang subukan ulit?"
    }
  } else {
    // Offline Fallback (random selection)
    response = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
  }

  history.value.push({ role: 'bot', text: response, reactions: [] })
  loading.value = false
  await scrollToBottom()
}
</script>

<template>
  <div class="ai-page">
    <div class="chat-card">
      <header class="chat-header">
        <div class="header-content">
          <div class="bot-info">
            <div class="status-dot"></div>
            <div>
              <h1>Wellness Guide</h1>
              <p>{{ isOnlineMode ? 'Online Support' : 'Offline Mode' }}</p>
            </div>
          </div>
          <div class="toggle-container">
            <label class="switch">
              <input type="checkbox" v-model="isOnlineMode">
              <span class="slider round"></span>
            </label>
          </div>
        </div>
      </header>

      <div class="chat-window" ref="chatWindow">
        <div v-for="(msg, index) in history" :key="index" :class="['msg-container', msg.role]">
          <div v-if="msg.role === 'bot'" class="bot-avatar">🤖</div>
          <div class="bubble-group">
            <div class="bubble">
              {{ msg.text }}
            </div>
            <div v-if="msg.role === 'bot' && index > 0" class="actions">
              <div class="emoji-picker">
                <span @click="addReaction(index, '❤️')">❤️</span>
                <span @click="addReaction(index, '🫂')">🫂</span>
                <span @click="addReaction(index, '✨')">✨</span>
              </div>
              <div class="applied-reactions">
                <span v-for="r in msg.reactions" :key="r" class="badge">{{ r }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div v-if="loading" class="msg-container bot">
          <div class="bot-avatar">🤖</div>
          <div class="bubble typing">Nagsusulat...</div>
        </div>

        <button v-if="lastError" @click="askAI(history[history.length-2].text)" class="retry-btn">
          🔄 Subukan Ulit
        </button>
      </div>

      <div class="mood-chips">
        <button v-for="c in categories" :key="c.label" @click="mood = c.prompt" class="chip">
          {{ c.emoji }} {{ c.label }}
        </button>
      </div>

      <form @submit.prevent="askAI()" class="chat-input">
        <div class="input-wrapper">
          <input 
            v-model="mood" 
            placeholder="Ano ang nasa isip mo?..." 
            maxlength="100"
            :disabled="loading"
          />
          <span class="char-limit" :class="{ 'danger': mood.length >= 90 }">
            {{ mood.length }}/100
          </span>
        </div>
        <button class="send-btn" :disabled="loading || mood.length < 2">
          <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M2,21L23,12L2,3V10L17,12L2,14V21Z" /></svg>
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.ai-page { display: flex; justify-content: center; align-items: center; min-height: 90vh; background: #f0f2f0; padding: 20px; font-family: sans-serif; }
.chat-card { width: 100%; max-width: 480px; height: 650px; background: white; border-radius: 20px; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,0.1); overflow: hidden; }

.chat-header { background: #4a6741; color: white; padding: 15px 20px; }
.header-content { display: flex; justify-content: space-between; align-items: center; }
.bot-info { display: flex; align-items: center; gap: 10px; }
.status-dot { width: 10px; height: 10px; background: #4dfd4d; border-radius: 50%; box-shadow: 0 0 8px #4dfd4d; }
.bot-info h1 { font-size: 1.1rem; margin: 0; }
.bot-info p { font-size: 0.75rem; opacity: 0.8; margin: 0; }

.chat-window { flex: 1; padding: 20px; overflow-y: auto; background: #fafafa; display: flex; flex-direction: column; gap: 15px; }
.msg-container { display: flex; gap: 10px; max-width: 85%; }
.user { align-self: flex-end; flex-direction: row-reverse; }
.bot { align-self: flex-start; }
.bot-avatar { font-size: 1.5rem; }
.bubble { padding: 12px 16px; border-radius: 18px; font-size: 0.95rem; line-height: 1.4; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
.user .bubble { background: #4a6741; color: white; border-bottom-right-radius: 2px; }
.bot .bubble { background: white; color: #333; border-bottom-left-radius: 2px; }

.actions { margin-top: 5px; display: flex; flex-direction: column; gap: 5px; }
.emoji-picker { display: flex; gap: 8px; font-size: 0.8rem; cursor: pointer; opacity: 0.5; transition: 0.3s; }
.emoji-picker:hover { opacity: 1; }
.badge { background: #eee; border-radius: 10px; padding: 2px 6px; font-size: 0.7rem; }

.mood-chips { display: flex; gap: 8px; padding: 10px 20px; overflow-x: auto; background: white; border-top: 1px solid #eee; }
.chip { flex-shrink: 0; padding: 6px 12px; border-radius: 20px; border: 1px solid #4a6741; background: none; color: #4a6741; cursor: pointer; font-size: 0.8rem; }
.chip:hover { background: #4a6741; color: white; }

.chat-input { padding: 15px 20px; display: flex; gap: 10px; background: white; border-top: 1px solid #eee; }
.input-wrapper { flex: 1; position: relative; }
input { width: 100%; padding: 10px 15px; border-radius: 25px; border: 1px solid #ddd; outline: none; }
.char-limit { position: absolute; right: 12px; top: 10px; font-size: 0.65rem; color: #999; }
.danger { color: #ff4d4d; font-weight: bold; }
.send-btn { background: #4a6741; color: white; border: none; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; }
.send-btn:disabled { background: #ccc; }

/* Switch Style */
.switch { position: relative; display: inline-block; width: 34px; height: 20px; }
.switch input { opacity: 0; width: 0; height: 0; }
.slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; transition: .4s; border-radius: 20px; }
.slider:before { position: absolute; content: ""; height: 14px; width: 14px; left: 3px; bottom: 3px; background-color: white; transition: .4s; border-radius: 50%; }
input:checked + .slider { background-color: #4dfd4d; }
input:checked + .slider:before { transform: translateX(14px); }

.retry-btn { margin: 0 auto; padding: 8px 16px; background: #ff4d4d; color: white; border: none; border-radius: 20px; cursor: pointer; }
.typing { font-style: italic; color: #999; }
</style>