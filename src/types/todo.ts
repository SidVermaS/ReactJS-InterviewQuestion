export type Todo = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}
export type TodoResponse = {
  todos: Todo[];
  limit: number
  skip: number
  total: number
}