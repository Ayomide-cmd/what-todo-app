import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Todo } from '../types/todo'
import { useIndexedDB } from '../composables/useIndexedDB'
import { generateId, createOperation, CLIENT_ID } from '../utils/crdt'

export const useTodoStore = defineStore('todos', () => {
  const todos = ref<Todo[]>([])
  const isOnline = ref(navigator.onLine)
  const lastSync = ref<number>(Date.now())
  
  const db = useIndexedDB()

  const activeTodos = computed(() => todos.value.filter(t => !t.completed))
  const completedTodos = computed(() => todos.value.filter(t => t.completed))
  const totalCount = computed(() => todos.value.length)

  async function init() {
    await db.initDB()
    await loadTodos()
    setupOnlineListeners()
  }

  async function loadTodos() {
    try {
      const savedTodos = await db.getAllTodos()
      todos.value = savedTodos.filter(t => !t.deleted)
    } catch (error) {
      console.error('Failed to load todos:', error)
    }
  }


  async function addTodo(text: string) {
    const newTodo: Todo = {
      id: generateId(),
      text,
      completed: false,
      timestamp: Date.now(),
      clientId: CLIENT_ID
    }

    todos.value.push(newTodo)

    try {
      await db.saveTodo(newTodo)
      const operation = createOperation('add', newTodo.id, newTodo)
      await db.saveOperation(operation)

      if (isOnline.value) {
        syncWithRemote()
      }
    } catch (error) {
      console.error('Failed to add todo:', error)
    }
  }

  // Toggle todo completion
  async function toggleTodo(id: string) {
    const todo = todos.value.find(t => t.id === id)
    if (!todo) return

    todo.completed = !todo.completed
    todo.timestamp = Date.now()

    try {
      await db.saveTodo(todo)
      const operation = createOperation('update', id, {
        completed: todo.completed,
        timestamp: todo.timestamp
      })
      await db.saveOperation(operation)

      if (isOnline.value) {
        syncWithRemote()
      }
    } catch (error) {
      console.error('Failed to toggle todo:', error)
    }
  }

  // Delete todo
  async function deleteTodo(id: string) {
    todos.value = todos.value.filter(t => t.id !== id)

    try {
      await db.deleteTodo(id)
      const operation = createOperation('delete', id, { deleted: true })
      await db.saveOperation(operation)

      if (isOnline.value) {
        syncWithRemote()
      }
    } catch (error) {
      console.error('Failed to delete todo:', error)
    }
  }

  // Sync with remote server (placeholder implementation)
  async function syncWithRemote() {
    try {
      const pendingOps = await db.getAllOperations()

      if (isOnline.value && pendingOps.length > 0) {
        console.log('🔄 Syncing operations with remote:', pendingOps)
        
        // TODO: Implement actual backend sync here
        // Example:
        // await fetch('/api/sync', {
        //   method: 'POST',
        //   body: JSON.stringify(pendingOps)
        // })
        
        // After successful sync, clear operations
        // await db.clearOperations()
        
        lastSync.value = Date.now()
      }
    } catch (error) {
      console.error('Sync failed:', error)
    }
  }

  // Setup online/offline listeners
  function setupOnlineListeners() {
    window.addEventListener('online', () => {
      isOnline.value = true
      syncWithRemote()
    })

    window.addEventListener('offline', () => {
      isOnline.value = false
    })
  }

  return {
    todos,
    isOnline,
    lastSync,
    activeTodos,
    completedTodos,
    totalCount,
    init,
    loadTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    syncWithRemote
  }
})