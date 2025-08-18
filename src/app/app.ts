import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UserList } from './components/user-list/user-list';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { UserForm } from './components/user-form/user-form';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'angular-http';
}
