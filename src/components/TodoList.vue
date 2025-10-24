<template>
    <ul v-if="todos.length > 0" class="todo-list">
      <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" />
    </ul>
    <div v-else class="empty-state">
      <div class="empty-icon">🫧</div>
      <p class="empty-text">No todos yet! Add one above ✨</p>
    </div>
  </template>
  
  <script setup lang="ts">
  import { Todo } from '../types/todo'
  import TodoItem from './TodoItem.vue'
  
  defineProps<{
    todos: Todo[]
  }>()
  </script>