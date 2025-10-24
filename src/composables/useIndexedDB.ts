import { ref } from 'vue'
import { Todo, CRDTOperation } from '../types/todo'

const DB_NAME = 'WhatTodoDatabase'
const DB_VERSION = 1
const TODOS_STORE = 'todos'
const OPERATIONS_STORE = 'operations'

export function useIndexedDB() {
  const db = ref<IDBDatabase | null>(null)

  // Initialize database
  async function initDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        db.value = request.result
        resolve(request.result)
      }

      request.onupgradeneeded = (event) => {
        const database = (event.target as IDBOpenDBRequest).result

        // Create todos store
        if (!database.objectStoreNames.contains(TODOS_STORE)) {
          const todoStore = database.createObjectStore(TODOS_STORE, { keyPath: 'id' })
          todoStore.createIndex('timestamp', 'timestamp', { unique: false })
        }

        // Create operations store
        if (!database.objectStoreNames.contains(OPERATIONS_STORE)) {
          const opStore = database.createObjectStore(OPERATIONS_STORE, { 
            keyPath: 'id', 
            autoIncrement: true 
          })
          opStore.createIndex('timestamp', 'timestamp', { unique: false })
        }
      }
    })
  }

  // Save todo to IndexedDB
  async function saveTodo(todo: Todo): Promise<void> {
    const database = db.value || await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([TODOS_STORE], 'readwrite')
      const store = transaction.objectStore(TODOS_STORE)
      const request = store.put(todo)

      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  }

  // Get all todos from IndexedDB
  async function getAllTodos(): Promise<Todo[]> {
    const database = db.value || await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([TODOS_STORE], 'readonly')
      const store = transaction.objectStore(TODOS_STORE)
      const request = store.getAll()

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  // Delete todo from IndexedDB
  async function deleteTodo(id: string): Promise<void> {
    const database = db.value || await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([TODOS_STORE], 'readwrite')
      const store = transaction.objectStore(TODOS_STORE)
      const request = store.delete(id)

      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  }

  // Save operation to IndexedDB
  async function saveOperation(operation: CRDTOperation): Promise<void> {
    const database = db.value || await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([OPERATIONS_STORE], 'readwrite')
      const store = transaction.objectStore(OPERATIONS_STORE)
      const request = store.add(operation)

      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  }

  // Get all operations from IndexedDB
  async function getAllOperations(): Promise<CRDTOperation[]> {
    const database = db.value || await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([OPERATIONS_STORE], 'readonly')
      const store = transaction.objectStore(OPERATIONS_STORE)
      const request = store.getAll()

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  // Clear all operations (after successful sync)
  async function clearOperations(): Promise<void> {
    const database = db.value || await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([OPERATIONS_STORE], 'readwrite')
      const store = transaction.objectStore(OPERATIONS_STORE)
      const request = store.clear()

      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  }

  return {
    initDB,
    saveTodo,
    getAllTodos,
    deleteTodo,
    saveOperation,
    getAllOperations,
    clearOperations
  }
}