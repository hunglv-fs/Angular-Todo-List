import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet, RouterLink } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { Routes } from '@angular/router';

const routes: Routes = [
  { path: 'login', loadComponent: () => import('./app/features/login/login.component').then(m => m.LoginComponent) },
  { path: 'todo', loadComponent: () => import('./app/features/todo/todo.component').then(m => m.TodoComponent) },
  { path: '', redirectTo: '/todo', pathMatch: 'full' }
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav>
      <a routerLink="/login">Login</a>
      <a routerLink="/todo">Todo</a>
    </nav>
    <router-outlet></router-outlet>
  `,
})
export class App {}

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]
});
