<template>
  <div class="app-container">
    <header class="app-header">
      <h1 class="app-title">what-ToDo🫧</h1>
      <div class="status-badge" :class="statusClass">
        <div class="status-indicator"></div>
        {{ statusText }}
      </div>
    </header>

    <TodoInput />
    <TodoList :todos="store.todos" />

    <div class="footer-info">
      <strong>✨ Features:</strong> Offline-first • CRDT sync • IndexedDB storage • Real-time updates
      <br />
      <span class="footer-stats">
        Data stored locally • {{ store.totalCount }} {{ store.totalCount === 1 ? 'todo' : 'todos' }} total
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useTodoStore } from './stores/todoStore'
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'

const store = useTodoStore()

const statusClass = computed(() => 
  store.isOnline ? 'status-online' : 'status-offline'
)

const statusText = computed(() => 
  store.isOnline ? 'Online & Syncing' : 'Offline Mode'
)

onMounted(() => {
  store.init()
})
</script> 
  