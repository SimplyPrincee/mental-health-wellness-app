<template>
  <div class="wellness-container">
    <header class="wellness-header">
      <h1>🌱 Wellness Tips</h1>
      <p>Small daily habits that lead to a healthier mind and body.</p>
    </header>

    <div class="tips-grid">
      <div class="tip-card" v-for="(tip, index) in tips" :key="index">
        <div class="tip-icon">{{ tip.icon }}</div>
        <h3>{{ tip.title }}</h3>
        <p>{{ tip.description }}</p>
      </div>
    </div>

    <footer class="wellness-footer">
      <p>Remember: Consistency is better than perfection.</p>
    </footer>
  </div>
</template>

<script setup>
const tips = [
  {
    icon: '💧',
    title: 'Stay Hydrated',
    description: 'Drinking enough water improves energy levels and brain function.'
  },
  {
    icon: '🚶',
    title: 'Daily Movement',
    description: 'A simple 15-minute walk can significantly lower stress hormones.'
  },
  {
    icon: '📵',
    title: 'Digital Detox',
    description: 'Try turning off screens 30 minutes before sleep for better rest.'
  },
  {
    icon: '🍎',
    title: 'Mindful Eating',
    description: 'Focus on the flavors and textures of your food without distractions.'
  }
]
</script>

<style scoped>
.wellness-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.wellness-header {
  text-align: center;
  margin-bottom: 40px;
}

.wellness-header h1 {
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.wellness-header p {
  color: #666;
  font-size: 1.1rem;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.tip-card {
  background: white;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  text-align: center;
  transition: transform 0.3s ease;
  border-top: 4px solid #6b8e23;
}

.tip-card:hover {
  transform: translateY(-5px);
}

.tip-icon {
  font-size: 2.5rem;
  margin-bottom: 15px;
}

.tip-card h3 {
  color: #344e41;
  margin-bottom: 10px;
}

.tip-card p {
  font-size: 0.95rem;
  color: #555;
  line-height: 1.5;
}

.wellness-footer {
  margin-top: 50px;
  text-align: center;
  font-style: italic;
  color: #888;
}
</style>