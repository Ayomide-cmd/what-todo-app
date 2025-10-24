import { Todo, CRDTOperation } from '../types/todo'

// Generate unique client ID
export const CLIENT_ID = `client-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

// Generate unique todo ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

// Create a CRDT operation
export function createOperation(
  type: CRDTOperation['type'],
  todoId: string,
  data: Partial<Todo>
): CRDTOperation {
  return {
    type,
    todoId,
    data,
    timestamp: Date.now(),
    clientId: CLIENT_ID
  }
}

// Merge todos using Last-Write-Wins (LWW) strategy
export function mergeTodos(local: Todo[], remote: Todo[]): Todo[] {
  const merged = new Map<string, Todo>()

  // Add all todos to map, keeping the one with latest timestamp
  ;[...local, ...remote].forEach(todo => {
    const existing = merged.get(todo.id)
    if (!existing || todo.timestamp > existing.timestamp) {
      merged.set(todo.id, todo)
    }
  })

  // Filter out deleted todos
  return Array.from(merged.values()).filter(todo => !todo.deleted)
}

// Apply a CRDT operation to todos array
export function applyOperation(todos: Todo[], operation: CRDTOperation): Todo[] {
  const todoIndex = todos.findIndex(t => t.id === operation.todoId)

  switch (operation.type) {
    case 'add':
      if (todoIndex === -1) {
        return [...todos, operation.data as Todo]
      }
      return todos

    case 'update':
      if (todoIndex !== -1) {
        const updated = [...todos]
        updated[todoIndex] = { ...updated[todoIndex], ...operation.data }
        return updated
      }
      return todos

    case 'delete':
      return todos.filter(t => t.id !== operation.todoId)

    default:
      return todos
  }
}