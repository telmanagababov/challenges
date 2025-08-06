import { Component, inject } from '@angular/core';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { TodoStore } from './store/todo.store';

@Component({
  selector: 'app-root',
  imports: [TodoListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly store = inject(TodoStore);
}
