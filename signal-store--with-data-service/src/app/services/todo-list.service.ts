import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoListService {
  private todos: Todo[] = [];

  getTodos(): Observable<Todo[]> {
    return of([...this.todos]).pipe(delay(500));
  }

  addTodo(title: string): Observable<Todo> {
    const todo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: new Date(),
    };
    this.todos.push(todo);
    return of(todo).pipe(delay(100));
  }

  removeTodo(id: string): Observable<Todo> {
    const todo = this.todos.find((todo) => todo.id === id);
    this.todos = this.todos.filter((todo) => todo.id !== id);
    return of(todo as Todo).pipe(delay(100));
  }

  toggleTodo(id: string): Observable<Todo> {
    const todo = this.todos.find((todo) => todo.id === id);
    this.todos = this.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    return of(todo as Todo).pipe(delay(100));
  }
}
