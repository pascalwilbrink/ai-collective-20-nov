---
theme: seriph
title: Building Better AI Agents
info: |
  ## Co Agents: The Future of AI User Interaction
  How AG-UI and CopilotKit are transforming the way users interact with AI.
class: text-center
drawings:
  persist: false
transition: fade-out
mdc: true
duration: 20min
highlighter: shiki
colorSchema: light
background: ./images/cover.png
fonts:
  sans: 'Inter'
  serif: 'Robot Slab'
  mono: 'Fira Code'
---

# Building Better AI Agents
## Why User Experience Matters

---
transition: fade-out
class: text-center
---

# Chatbots

<div class="relative">
  <div class="grid grid-cols-3 gap-10 mt-2">
    <div v-motion
      :initial="{ opacity: 0, y: 20 }"
      :enter="{ opacity: 1, y: 0, transition: { delay: 400 } }">
      <img
        src="./images/chatbot-1.png"
        class="w-full rounded-xl shadow-lg"
      />
    </div>
    <div v-motion
      :initial="{ opacity: 0, y: 20 }"
      :enter="{ opacity: 1, y: 0, transition: { delay: 800 } }">
      <img
        src="./images/chatbot-2.png"
        class="w-full rounded-xl shadow-lg"
      />
    </div>
    <div v-motion
      :initial="{ opacity: 0, y: 20 }"
      :enter="{ opacity: 1, y: 0, transition: { delay: 1200 } }">
      <img
        src="./images/chatbot-3.png"
        class="w-full rounded-xl shadow-lg"
      />
    </div>
  </div>
  <div v-motion
    :initial="{ opacity: 0 }"
    :enter="{ opacity: 1, transition: { delay: 2000 } }"
    class="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-800/90 backdrop-blur-sm text-gray-200 text-lg px-8 py-3 rounded-lg shadow-xl">
    We've all used them... but do they really work?
  </div>
</div>

---
transition: fade-out
class: text-center
---

# The Reality Check

<div class="flex justify-center mt-12 mb-12">
  <div
    class="p-6 bg-white rounded-xl shadow-xl"
    style="transform: rotate(-5deg);"
  >
    <img
      src="./images/forbes.png"
      class="w-[40rem] rounded-lg"
    />
  </div>
</div>

<div v-click class="text-2xl font-bold text-red-500 mt-8">
  95% of AI pilots fail
</div>

<p class="text-sm text-gray-500 mt-16 text-center italic">
  Source: https://www.forbes.com/sites/andreahill/2025/08/21/why-95-of-ai-pilots-fail-and-what-business-leaders-should-do-instead/
</p>

---
transition: fade-out
class: text-center
---

# Chatbots

<div class="flex justify-center mt-2">
  <img
    src="./images/ah-chatbot.png"
    class="w-[55rem] max-w-full rounded-2xl shadow-xl"
  />
</div>

---
class: text-center
---

# The Problem with Traditional Chatbots

<div class="flex justify-center mt-2">
  <div class="relative">
    <img
      src="./images/ah-chatbot.png"
      class="w-[55rem] max-w-full rounded-2xl shadow-xl"
    />
    <img
      src="./images/ah-chatbot-overlay.png"
      class="w-[55rem] max-w-full absolute top-0 left-0 pointer-events-none opacity-80"
    />
    <div class="absolute inset-0 flex flex-col justify-center ml-4">
      <div class="bg-black/70 text-white p-8 rounded-xl backdrop-blur-sm w-[38rem]">
        <h2 v-click class="text-3xl font-bold mb-6">AI Agents are...</h2>
        <div class="space-y-3 text-xl text-left">
          <p v-click class="flex items-center gap-3">
            <span class="text-red-400">❌</span> Missing Context
          </p>
          <p v-click class="flex items-center gap-3">
            <span class="text-red-400">❌</span> Bound to the chatbox
          </p>
          <p v-click class="flex items-center gap-3">
            <span class="text-red-400">❌</span> Mostly text-based
          </p>
          <p v-click class="flex items-center gap-3">
            <span class="text-red-400">❌</span> Disconnected from your workflow
          </p>
        </div>
      </div>
    </div>
  </div>
</div>

---
transition: fade
class: text-center
---

# From this...

<div class="flex justify-center items-center mt-12">
  <div class="relative">
    <img
      src="/images/appointing-ai.png"
      alt="Traditional AI interaction"
      class="w-[32rem] rounded-2xl shadow-2xl"
      style="animation: fadeDown 1.2s ease-out both 0.5s;"
    />
    <div 
      class="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg"
      style="animation: fadeUp 0.8s ease-out both 1.7s;"
    >
      Appointing AI
    </div>
  </div>
</div>

<style>
@keyframes fadeDown {
  0% { opacity: 0; transform: translateY(-40px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes fadeUp {
  0% { opacity: 0; transform: translate(-50%, 20px); }
  100% { opacity: 1; transform: translate(-50%, 0); }
}

@media (prefers-reduced-motion: reduce) {
  img, div { animation: none !important; }
}
</style>

---
transition: fade-out
class: text-center
---

# ...To this

<div class="flex justify-center items-center mt-12">
  <div class="relative">
    <img
      src="/images/interacting-ai.png"
      alt="Co-Agent interaction"
      class="w-[32rem] rounded-2xl shadow-2xl"
      style="animation: fadeDown 1.2s ease-out both 0.5s;"
    />
    <div 
      class="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg"
      style="animation: fadeUp 0.8s ease-out both 1.7s;"
    >
      Interacting AI
    </div>
  </div>
</div>

<style>
@keyframes fadeDown {
  0% { opacity: 0; transform: translateY(-40px); }
  100% { opacity: 1; transform: translateY(0); }
}

@keyframes fadeUp {
  0% { opacity: 0; transform: translate(-50%, 20px); }
  100% { opacity: 1; transform: translate(-50%, 0); }
}

@media (prefers-reduced-motion: reduce) {
  img, div { animation: none !important; }
}
</style>

---
transition: fade-out
class: text-center
---

<div class="flex flex-col items-center justify-center h-full gap-6 relative">
  <img
    src="./images/copilot-kit-logo.svg"
    class="w-[20rem] max-w-full animate-scaleIn"
  />
  <h1 class="text-6xl font-bold mt-4 animate-fadeUp">
    Co Agents
  </h1>
  <p class="text-xl text-gray-600 animate-fadeUp" style="animation-delay: 1.4s !important;">
    AI that works <span class="text-blue-600 font-semibold">with</span> you, not just <span class="text-gray-500">for</span> you
  </p>
  <div class="absolute inset-0 flex justify-center items-center pointer-events-none">
    <div class="w-[28rem] h-[28rem] rounded-full bg-gradient-to-r from-blue-400 to-purple-600 opacity-20 animate-pulse-slow"></div>
  </div>
</div>

<style>
@keyframes scaleIn {
  0% { transform: scale(0.5); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
.animate-scaleIn {
  animation: scaleIn 1.2s ease-out forwards;
}

@keyframes fadeUp {
  0% { transform: translateY(20px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}
.animate-fadeUp {
  animation: fadeUp 1s ease-out 1.2s forwards;
}

@keyframes pulseSlow {
  0%, 100% { transform: scale(1); opacity: 0.2; }
  50% { transform: scale(1.1); opacity: 0.3; }
}
.animate-pulse-slow {
  animation: pulseSlow 3s ease-in-out infinite;
}
</style>

---
transition: fade-out
class: text-center
---

# What Makes Co Agents Different?

<div class="grid grid-cols-2 gap-6 mt-8 px-20">
  <div v-click class="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-2xl shadow-lg border border-blue-200">
    <div class="text-5xl mb-2">🎯</div>
    <h3 class="text-2xl font-bold text-blue-900">Context-Aware</h3>
    <p class="text-gray-700">Access to your application state, user data, and workflow</p>
  </div>

  <div v-click class="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-2xl shadow-lg border border-purple-200">
    <div class="text-5xl mb-2">🔗</div>
    <h3 class="text-2xl font-bold text-purple-900">Integrated</h3>
    <p class="text-gray-700">Native UI components that feel part of your application</p>
  </div>

  <div v-click class="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-2xl shadow-lg border border-green-200">
    <div class="text-5xl mb-2">⚡</div>
    <h3 class="text-2xl font-bold text-green-900">Interactive</h3>
    <p class="text-gray-700">Real-time collaboration and immediate feedback</p>
  </div>

  <div v-click class="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-2xl shadow-lg border border-orange-200">
    <div class="text-5xl mb-2">🎨</div>
    <h3 class="text-2xl font-bold text-orange-900">Rich UI</h3>
    <p class="text-gray-700">Beyond text - charts, forms, interactive elements</p>
  </div>
</div>

---
transition: fade-out
layout: center
---

# Demo

<div class="text-center mt-8">
  <p class="text-xl text-gray-600">Let's see Co Agents in action</p>
</div>

---
transition: fade-out
class: text-center
---

# Real-World Use Cases

<div class="grid grid-cols-3 gap-8 mt-12 px-12">
  <div v-click class="relative group">
    <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-gray-200 hover:border-blue-400">
      <div class="text-4xl mb-4">🛒</div>
      <h3 class="text-xl font-bold mb-3">E-commerce</h3>
      <p class="text-gray-600 text-sm">AI assistant helps customers find products, compare options, and complete purchases</p>
    </div>
  </div>

  <div v-click class="relative group">
    <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-gray-200 hover:border-purple-400">
      <div class="text-4xl mb-4">📊</div>
      <h3 class="text-xl font-bold mb-3">Data Analysis</h3>
      <p class="text-gray-600 text-sm">Co-pilot generates insights, creates visualizations, and updates dashboards in real-time</p>
    </div>
  </div>

  <div v-click class="relative group">
    <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-gray-200 hover:border-green-400">
      <div class="text-4xl mb-4">✍️</div>
      <h3 class="text-xl font-bold mb-3">Content Creation</h3>
      <p class="text-gray-600 text-sm">AI collaborates on documents, suggests edits, and maintains brand consistency</p>
    </div>
  </div>
</div>

<div v-click class="mt-12 text-gray-500 italic">
  All powered by the same underlying protocol: AG-UI
</div>

---
transition: fade-out
class: text-center
---

# AG-UI Protocol

<div class="text-2xl font-light mb-4 text-gray-600">AGent User Interaction</div>

<div class="mt-12 max-w-4xl mx-auto">
  <div v-click class="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-2xl shadow-xl mb-8">
    <p class="text-2xl font-semibold">A standardized protocol for AI agents to interact with user interfaces</p>
  </div>

  <div class="grid grid-cols-2 gap-6 mt-12 text-left">
    <div v-click class="flex items-start gap-4">
      <span class="text-3xl">🔌</span>
      <div>
        <h4 class="font-bold text-lg mb-2">Framework Agnostic</h4>
        <p class="text-gray-600 text-sm">Works with React, Vue, Angular, and more</p>
      </div>
    </div>
    <div v-click class="flex items-start gap-4">
      <span class="text-3xl">🌐</span>
      <div>
        <h4 class="font-bold text-lg mb-2">Open Standard</h4>
        <p class="text-gray-600 text-sm">Community-driven specification</p>
      </div>
    </div>
    <div v-click class="flex items-start gap-4">
      <span class="text-3xl">🚀</span>
      <div>
        <h4 class="font-bold text-lg mb-2">Production Ready</h4>
        <p class="text-gray-600 text-sm">Used by companies worldwide</p>
      </div>
    </div>
    <div v-click class="flex items-start gap-4">
      <span class="text-3xl">🔒</span>
      <div>
        <h4 class="font-bold text-lg mb-2">Secure by Design</h4>
        <p class="text-gray-600 text-sm">Built-in security and privacy controls</p>
      </div>
    </div>
  </div>
</div>

---
transition: fade-out
layout: image
image: images/ai-protocol-stack.avif
class: with-bg
backgroundSize: contain
---

<style>
.with-bg {
  background-color: #f4f8ff !important;
}
</style>

---
transition: fade-out
class: text-center
---

# Agent Framework Support

<div class="grid grid-cols-4 gap-8 mt-16 px-16">
  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 0 } }" class="flex flex-col items-center gap-4">
    <div class="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-3">
      <img src="./images/agno-logo.png" alt="Agno" class="w-full h-full object-contain" />
    </div>
    <p class="font-semibold text-lg">Agno</p>
  </div>

  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 500 } }" class="flex flex-col items-center gap-4">
    <div class="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-3">
      <img src="./images/crew_only_logo.png" alt="CrewAI" class="w-full h-full object-contain" />
    </div>
    <p class="font-semibold text-lg">CrewAI</p>
  </div>

  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 1000 } }" class="flex flex-col items-center gap-4">
    <div class="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-3">
      <img src="./images/langchain-logo.png" alt="LangChain" class="w-full h-full object-contain" />
    </div>
    <p class="font-semibold text-lg">LangChain</p>
  </div>

  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 1500 } }" class="flex flex-col items-center gap-4">
    <div class="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-3">
      <img src="./images/adk-logo.png" alt="Google ADK" class="w-full h-full object-contain" />
    </div>
    <p class="font-semibold text-lg">Google ADK</p>
  </div>

  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 2000 } }" class="flex flex-col items-center gap-4">
    <div class="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-3">
      <img src="./images/microsoft-agent-logo.png" alt="Microsoft Agent" class="w-full h-full object-contain" />
    </div>
    <p class="font-semibold text-lg">Microsoft Agent</p>
  </div>

  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 2500 } }" class="flex flex-col items-center gap-4">
    <div class="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-3">
      <img src="./images/spring-ai.png" alt="Spring AI" class="w-full h-full object-contain" />
    </div>
    <p class="font-semibold text-lg">Spring AI</p>
  </div>

  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 3000 } }" class="flex flex-col items-center gap-4">
    <div class="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-3">
      <img src="./images/pydantic-logo.png" alt="Pydantic" class="w-full h-full object-contain" />
    </div>
    <p class="font-semibold text-lg">Pydantic</p>
  </div>

  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 3500 } }" class="flex flex-col items-center gap-4">
    <div class="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
      <span class="text-4xl text-white font-bold">+</span>
    </div>
    <p class="font-semibold text-lg">More...</p>
  </div>
</div>

<div v-motion :initial="{ opacity: 0 }" :enter="{ opacity: 1, transition: { delay: 4000 } }" class="mt-12 text-gray-500">
  Build once, deploy anywhere
</div>

---
transition: fade-out
class: text-center
---

# Frontend Support

<div class="grid grid-cols-4 gap-12 mt-20 px-16">
  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 0 } }" class="flex flex-col items-center gap-4">
    <div class="w-32 h-32 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-4">
      <img src="./images/react-logo.png" alt="React" class="w-full h-full object-contain" />
    </div>
    <p class="font-semibold text-lg text-center">React / Next.js</p>
  </div>

  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 500 } }" class="flex flex-col items-center gap-4">
    <div class="w-32 h-32 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-4 relative">
      <img src="./images/angular-logo.png" alt="Angular" class="w-full h-full object-contain opacity-50" />
      <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
        <span class="bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">In Progress</span>
      </div>
    </div>
    <p class="font-semibold text-lg text-gray-500 text-center">Angular</p>
  </div>

  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 1000 } }" class="flex flex-col items-center gap-4">
    <div class="w-32 h-32 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-4 relative">
      <img src="./images/lit-logo.svg" alt="Lit" class="w-full h-full object-contain opacity-50" />
      <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
        <span class="bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">In Progress</span>
      </div>
    </div>
    <p class="font-semibold text-lg text-gray-500 text-center">Lit</p>
  </div>

  <div v-motion :initial="{ opacity: 0, y: 20 }" :enter="{ opacity: 1, y: 0, transition: { delay: 1500 } }" class="flex flex-col items-center gap-4">
    <div class="w-32 h-32 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform p-4 relative">
      <img src="./images/vue-logo.png" alt="Vue" class="w-full h-full object-contain opacity-50" />
      <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
        <span class="bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-md">In Progress</span>
      </div>
    </div>
    <p class="font-semibold text-lg text-gray-500 text-center">Vue</p>
  </div>
</div>

<div v-motion :initial="{ opacity: 0 }" :enter="{ opacity: 1, transition: { delay: 2000 } }" class="mt-16 text-gray-500">
  Universal frontend integration
</div>

---
transition: fade-out
class: text-center
---

# Key Benefits

<div class="grid grid-cols-2 gap-x-16 gap-y-8 mt-12 px-24 text-left">

  <div v-motion
    :initial="{ opacity: 0, y: 20 }"
    :enter="{ opacity: 1, y: 0, transition: { delay: 1000 } }"
    class="flex gap-4 items-start">
    <div class="text-3xl">⚡</div>
    <div>
      <h3 class="text-xl font-bold mb-2">Faster Development</h3>
      <p class="text-gray-400">Pre-built components and integrations</p>
    </div>
  </div>

  <div v-motion
    :initial="{ opacity: 0, y: 20 }"
    :enter="{ opacity: 1, y: 0, transition: { delay: 1500 } }"
    class="flex gap-4 items-start">
    <div class="text-3xl">💰</div>
    <div>
      <h3 class="text-xl font-bold mb-2">Lower Costs</h3>
      <p class="text-gray-400">No reinventing the wheel over and over again</p>
    </div>
  </div>

  <div v-motion
    :initial="{ opacity: 0, y: 20 }"
    :enter="{ opacity: 1, y: 0, transition: { delay: 2000 } }"
    class="flex gap-4 items-start">
    <div class="text-3xl">😊</div>
    <div>
      <h3 class="text-xl font-bold mb-2">Better User Experience</h3>
      <p class="text-gray-400">Natural, intuitive interactions users love</p>
    </div>
  </div>

  <div v-motion
    :initial="{ opacity: 0, y: 20 }"
    :enter="{ opacity: 1, y: 0, transition: { delay: 2500 } }"
    class="flex gap-4 items-start">
    <div class="text-3xl">🔧</div>
    <div>
      <h3 class="text-xl font-bold mb-2">Easy Integration</h3>
      <p class="text-gray-400">Add AI to existing apps in hours, not months</p>
    </div>
  </div>
</div>

---
transition: fade-out
class: text-center
---

# Learn More

<div class="grid grid-cols-2 gap-12 mt-16 px-24">
  <div class="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg border border-blue-200 hover:border-blue-400 transition-colors">
    <h3 class="text-2xl font-bold mb-4 text-blue-900">CopilotKit</h3>
    <p class="text-gray-700 mb-6">Open source platform for building Co Agents</p>
    <a href="https://copilotkit.ai" target="_blank" class="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
      Visit copilotkit.ai →
    </a>
  </div>

  <div class="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl shadow-lg border border-purple-200 hover:border-purple-400 transition-colors">
    <h3 class="text-2xl font-bold mb-4 text-purple-900">AG-UI Protocol</h3>
    <p class="text-gray-700 mb-6">The open standard for agent interfaces</p>
    <a href="https://ag-ui.com" target="_blank" class="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
      Visit ag-ui.com →
    </a>
  </div>
</div>

<div class="mt-16 text-gray-500">
  <p class="text-lg">Join the community building the future of AI interaction</p>
</div>

---
class: text-center
transition: fade-out
---

# A2UI vs AG-UI

<div class="bg-gray-800 border-2 border-gray-600 rounded-lg p-6 mx-auto max-w-3xl">
  <h3 class="text-2xl font-bold text-white mb-4">A2UI ≠ Competitor to AG-UI</h3>
  
  <div class="text-left space-y-3 text-gray-200">
    <p><span class="text-yellow-400 font-semibold">AG-UI:</span> General-purpose, bi-directional connection between user-facing apps and agentic backends</p>
    <p><span class="text-green-400 font-semibold">A2UI:</span> Generative UI spec (by Google) for agents to return UI widgets</p>
    <p class="text-gray-300 italic pt-2">→ They're complementary! CopilotKit & AG-UI are implementing full A2UI compatibility.</p>
  </div>
</div>

---
transition: fade-out
class: text-center
layout: end
---

# Questions?

<div class="mt-12 text-xl text-gray-600">
  Let's build better AI experiences together
</div>

<div class="mt-8 flex justify-center gap-8">
  <div class="text-gray-600">
    <span class="font-semibold">CopilotKit:</span> copilotkit.ai
  </div>
  <div class="text-gray-600">
    <span class="font-semibold">AG-UI:</span> ag-ui.com
  </div>
</div>