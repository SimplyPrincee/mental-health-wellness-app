<template>
  <div class="container">
    <div class="hero">
      <span class="icon">🌿</span>
      <h1>Breathe. Relax. Heal.</h1>
      <p>Your safe space for mental clarity and emotional support.</p>
      <button @click="$router.push('/breathing')" class="cta">Start Exploring</button>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 800px;
  margin: 50px auto;
  text-align: center;
}
.hero {
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}
.icon { font-size: 50px; }
h1 { color: #2c3e50; margin: 20px 0; }
p { color: #555; font-size: 1.1rem; }
.cta {
  margin-top: 20px;
  padding: 12px 30px;
  background: #6b8e23;
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 1rem;
}
</style>