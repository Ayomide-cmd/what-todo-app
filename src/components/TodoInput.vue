<template>
    <div class="todo-input-container">
      <input
        v-model="newTodoText"
        @keyup.enter="handleAdd"
        type="text"
        class="todo-input"
        placeholder="What needs to be done? ✨"
      />
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue'
  import { useTodoStore } from '../stores/todoStore'
  
  const store = useTodoStore()
  const newTodoText = ref('')
  
  function handleAdd() {
    if (newTodoText.value.trim()) {
      store.addTodo(newTodoText.value.trim())
      newTodoText.value = ''
    }
  }
  </script>