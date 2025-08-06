import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card shadow-sm">
      <div class="card-header bg-primary text-white">
        <h2 class="h4 mb-0">Todo List ({{ todosCount() }} total)</h2>
      </div>
      <div class="card-body">
        <!-- Add todo form -->
        <div class="row g-3 mb-4">
          <div class="col-md-8">
            <input
              #todoInput
              type="text"
              class="form-control"
              placeholder="Add a new todo..."
              (keyup.enter)="
                addTodo.emit(todoInput.value); todoInput.value = ''
              "
            />
          </div>
          <div class="col-md-4">
            <button
              class="btn btn-primary w-100"
              (click)="addTodo.emit(todoInput.value); todoInput.value = ''"
            >
              <i class="bi bi-plus-circle me-2"></i>Add Todo
            </button>
          </div>
        </div>

        <!-- Todo list -->
        <div class="list-group">
          @for (todo of todos(); track todo.id) {
          <div
            class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
            [class.list-group-item-secondary]="todo.completed"
          >
            <div class="form-check d-flex align-items-center">
              <input
                class="form-check-input me-3"
                type="checkbox"
                [checked]="todo.completed"
                (change)="toggleTodo.emit(todo.id)"
                [id]="'todo-' + todo.id"
              />
              <label class="form-check-label" [for]="'todo-' + todo.id">
                <span
                  class="todo-title"
                  [class.text-decoration-line-through]="todo.completed"
                >
                  {{ todo.title }}
                </span>
              </label>
            </div>
            <button
              class="btn btn-outline-danger btn-sm"
              (click)="removeTodo.emit(todo.id)"
            >
              <i class="bi bi-trash"></i>
            </button>
          </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class TodoListComponent {
  readonly todos = input<Todo[]>([]);
  readonly todosCount = computed(() => this.todos().length);

  readonly addTodo = output<string>();
  readonly toggleTodo = output<string>();
  readonly removeTodo = output<string>();
}
