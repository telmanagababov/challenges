import { HttpErrorResponse } from '@angular/common/http';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export interface TodoState {
  data: Todo[];
  loading: boolean;
  error: HttpErrorResponse | null;
}

export const initialState: TodoState = {
  data: [],
  loading: false,
  error: null,
};
