<template>
  <div class="ai-container">
    <div class="chat-card">
      <header class="chat-header">
        <div class="status-dot"></div>
        <h1>AI Wellness Guide</h1>
        <p>Always here to listen.</p>
      </header>

      <div class="chat-window" ref="chatWindow">
        <div v-for="(msg, index) in messages" :key="index" :class="['message', msg.role]">
          <div v-if="msg.role === 'bot'" class="avatar">🤖</div>
          <div class="bubble">
            {{ msg.text }}
          </div>
        </div>
      </div>

      <form @submit.prevent="sendMessage" class="chat-input-area">
        <input 
          v-model="userInput" 
          type="text" 
          placeholder="Share your thoughts..." 
          required
        />
        <button type="submit" class="send-btn" :disabled="!userInput.trim()">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path fill="currentColor" d="M2,21L23,12L2,3V10L17,12L2,14V21Z" />
          </svg>
        </button>
      </form>
      <p class="lab-note">⚠️ AI Backend Integration will be active in Lab 3.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue';

const userInput = ref('');
const chatWindow = ref(null);

// Initial conversation data
const messages = ref([
  { role: 'bot', text: "Hello! I'm your Wellness Companion. How are you feeling today?" }
]);

const sendMessage = async () => {
  if (!userInput.value.trim()) return;

  // 1. Add User Message
  messages.value.push({
    role: 'user',
    text: userInput.value
  });

  const savedInput = userInput.value;
  userInput.value = ''; // Clear input

  // 2. Auto-scroll to bottom
  await nextTick();
  chatWindow.value.scrollTop = chatWindow.value.scrollHeight;

  // 3. Temporary Lab 2 Response
  setTimeout(async () => {
    messages.value.push({
      role: 'bot',
      text: `I heard you say: "${savedInput}". I'll be able to give you a real AI response once we finish Lab 3!`
    });
    await nextTick();
    chatWindow.value.scrollTop = chatWindow.value.scrollHeight;
  }, 1000);
};
</script>

<style scoped>
.ai-container {
  max-width: 600px;
  margin: 20px auto;
  height: 80vh;
}

.chat-card {
  background: white;
  height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  overflow: hidden;
}

.chat-header {
  background: #6b8e23;
  color: white;
  padding: 15px;
  text-align: center;
}

.status-dot {
  width: 10px;
  height: 10px;
  background: #4dfd4d;
  border-radius: 50%;
  margin: 0 auto 5px;
  box-shadow: 0 0 5px #4dfd4d;
}

.chat-window {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background: #fdfdfd;
  display: flex;
  flex-direction: column;
  gap: 15px;
  scroll-behavior: smooth;
}

.message { display: flex; align-items: flex-end; gap: 10px; max-width: 85%; }
.user { align-self: flex-end; flex-direction: row-reverse; }
.bot { align-self: flex-start; }

.avatar { font-size: 1.5rem; }

.bubble {
  padding: 12px 16px;
  border-radius: 18px;
  font-size: 0.95rem;
  line-height: 1.4;
}

.bot .bubble { background: #f0f2f5; color: #333; border-bottom-left-radius: 2px; }
.user .bubble { background: #6b8e23; color: white; border-bottom-right-radius: 2px; }

.chat-input-area {
  padding: 15px;
  border-top: 1px solid #eee;
  display: flex;
  gap: 10px;
}

input {
  flex: 1;
  padding: 12px 20px;
  border: 1px solid #ddd;
  border-radius: 25px;
  outline: none;
  background: #fff;
  font-size: 1rem;
}

input:focus { border-color: #6b8e23; }

.send-btn {
  background: #6b8e23;
  color: white;
  border: none;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.send-btn:disabled { background: #ccc; cursor: not-allowed; }

.lab-note {
  text-align: center;
  font-size: 0.7rem;
  color: #999;
  padding-bottom: 5px;
}
</style>