import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="todo-container">
      <h2>Todo List</h2>
      
      <div class="add-todo">
        <input 
          [(ngModel)]="newTodoText" 
          (keyup.enter)="addTodo()" 
          placeholder="Add new todo..."
        >
        <button (click)="addTodo()">Add</button>
      </div>

      <ul class="todo-list">
        @for (todo of todos; track todo.id) {
          <li class="todo-item" [class.completed]="todo.completed">
            <input 
              type="checkbox" 
              [(ngModel)]="todo.completed"
            >
            <span>{{ todo.text }}</span>
            <button 
              class="remove-btn" 
              (click)="removeTodo(todo.id)"
            >
              Remove
            </button>
          </li>
        }
      </ul>
    </div>
  `,
  styles: [`
    .todo-container {
      max-width: 500px;
      margin: 20px auto;
      padding: 20px;
    }
    
    .add-todo {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }
    
    .add-todo input {
      flex: 1;
      padding: 8px;
    }
    
    .todo-list {
      list-style: none;
      padding: 0;
    }
    
    .todo-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px;
      border: 1px solid #ddd;
      margin-bottom: 5px;
    }
    
    .todo-item.completed span {
      text-decoration: line-through;
      opacity: 0.6;
    }
    
    .todo-item span {
      flex: 1;
    }
    
    .remove-btn {
      background: #ff4444;
      color: white;
      border: none;
      padding: 5px 10px;
      cursor: pointer;
      border-radius: 3px;
    }
    
    .remove-btn:hover {
      background: #cc0000;
    }
  `]
})
export class TodoComponent {
  todos: TodoItem[] = [
    { id: 1, text: 'Learn Angular', completed: false },
    { id: 2, text: 'Build todo app', completed: false },
    { id: 3, text: 'Test remove functionality', completed: false }
  ];
  
  newTodoText = '';
  private nextId = 4;

  addTodo() {
    if (this.newTodoText.trim()) {
      this.todos.push({
        id: this.nextId++,
        text: this.newTodoText.trim(),
        completed: false
      });
      this.newTodoText = '';
    }
  }

  removeTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }
}