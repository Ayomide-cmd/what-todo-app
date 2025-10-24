<template>
    <li class="todo-item" @click="handleToggle">
      <div class="todo-checkbox" :class="{ checked: todo.completed }">
        <svg
          v-if="todo.completed"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          stroke-width="3"
        >
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <span class="todo-text" :class="{ completed: todo.completed }">
        {{ todo.text }}
      </span>
      <button @click.stop="handleDelete" class="delete-btn">Delete</button>
    </li>
  </template>
  
  <script setup lang="ts">
  import { Todo } from '../types/todo'
  import { useTodoStore } from '../stores/todoStore'
  
  const props = defineProps<{
    todo: Todo
  }>()
  
  const store = useTodoStore()
  
  function handleToggle() {
    store.toggleTodo(props.todo.id)
  }
  
  function handleDelete() {
    store.deleteTodo(props.todo.id)
  }
  </script>