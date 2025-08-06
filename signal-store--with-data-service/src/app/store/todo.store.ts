import { inject } from '@angular/core';
import { signalStore, withMethods, withState } from '@ngrx/signals';
import { initialState } from '../models/todo.model';
import { TodoListService } from '../services/todo-list.service';
import { withDataService } from './features/with-data-service.feature';

export const TodoStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withDataService(TodoListService, (service) => service.getTodos(), []),

  withMethods((store, todoService = inject(TodoListService)) => ({
    addTodo(title: string) {
      store.execute(() => todoService.addTodo(title));
    },
    removeTodo(id: string) {
      store.execute(() => todoService.removeTodo(id));
    },
    toggleTodo(id: string) {
      store.execute(() => todoService.toggleTodo(id));
    },
  }))
);
