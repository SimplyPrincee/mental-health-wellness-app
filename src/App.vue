<template>
  <div id="app-layout">
    <nav class="navbar">
      <div class="logo">🧠 WellnessBuddy</div>
      <div class="links">
        <router-link to="/">Home</router-link>
        <router-link to="/breathing">Breathing</router-link>
        <router-link to="/wellness">Tips</router-link>
        <router-link to="/ai-support" class="ai-btn">AI Help</router-link>
      </div>
    </nav>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style>
/* Internal Global-like styles */
#app-layout {
  font-family: 'Segoe UI', sans-serif;
  background-color: #faf9f6;
  min-height: 100vh;
  margin: 0;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 5%;
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.logo { font-weight: bold; color: #6b8e23; font-size: 1.2rem; }

.links a {
  text-decoration: none;
  margin-left: 20px;
  color: #666;
  font-weight: 500;
  transition: 0.3s;
}

.links a.router-link-active { color: #6b8e23; }

.ai-btn {
  background: #6b8e23;
  color: white !important;
  padding: 8px 16px;
  border-radius: 20px;
}

.content { padding: 20px; }
</style>