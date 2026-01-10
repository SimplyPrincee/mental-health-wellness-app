# 🧠 Mental Health & Wellness Companion - Requirements Mapping

This document maps the user requirements to the specific architectural components implemented in the Vue.js project.

| User Story | Page / Route | Component / View | Implementation Status |
| :--- | :--- | :--- | :--- |
| "As a user, I want a calm landing page to feel welcomed." | Home (`/`) | `Home.vue` | ✅ Completed |
| "As a user, I want to practice timed breathing to reduce anxiety." | Breathing (`/breathing`) | `Breathing.vue` | ✅ UI & Animation Set |
| "As a user, I want to read daily tips to improve my wellness habits." | Wellness (`/wellness`) | `Wellness.vue` | ✅ Grid Layout Set |
| "As a user, I want to talk to an AI for immediate emotional support." | AI Support (`/ai-support`) | `AiSupport.vue` | ⏳ UI Done (Logic in Lab 3) |
| "As a user, I want a consistent navigation bar to move between features." | Layout Shell | `App.vue` & `Navbar` | ✅ Completed |

---

## 🛠 Project Architecture Summary

- **Framework:** Vue 3 (Composition API)
- **Routing:** Vue Router (Web History mode)
- **Styling:** Internal Scoped CSS (for component modularity)
- **State Management:** Reactive `ref` and `v-model` for chat interactions.