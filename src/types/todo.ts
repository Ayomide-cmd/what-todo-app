export interface Todo {
    id: string
    text: string
    completed: boolean
    timestamp: number
    clientId: string
    deleted?: boolean
  }
  
  export interface CRDTOperation {
    type: 'add' | 'update' | 'delete'
    todoId: string
    data: Partial<Todo>
    timestamp: number
    clientId: string
  }