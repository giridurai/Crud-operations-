import { Component } from '@angular/core';
import { User } from '../../services/user';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-user-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  users: User[] = [];
  constructor(private userService: User) {}
  ngOnInit(): void {
    this.userService.getUsers().subscribe((data) => (this.users = data));
  }

  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe(() => {
      this.users = this.users.filter((user) => user.id !== id);
      Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'User Deleted successfully',
        showConfirmButton: false,
        timer: 1500,
      });
    });
  }
}
