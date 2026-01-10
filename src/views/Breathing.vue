<template>
  <div class="container">
    <div class="card">
      <h1>Mindful Breathing</h1>
      <p>Inhale as the circle grows, exhale as it shrinks.</p>
      
      <div class="circle-container">
        <div class="breathing-circle"></div>
      </div>
      
      <div class="timer">Ready to start?</div>
    </div>
  </div>
</template>

<style scoped>
.container { max-width: 600px; margin: 40px auto; text-align: center; }
.card { background: white; padding: 30px; border-radius: 20px; }

.circle-container {
  height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.breathing-circle {
  width: 100px;
  height: 100px;
  background: #a3b18a;
  border-radius: 50%;
  animation: breathe 8s infinite ease-in-out;
}

@keyframes breathe {
  0%, 100% { transform: scale(1); background: #a3b18a; }
  50% { transform: scale(2.2); background: #dad7cd; }
}

.timer { margin-top: 20px; font-weight: bold; color: #344e41; }
</style>