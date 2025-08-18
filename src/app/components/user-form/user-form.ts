import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OnInit } from '@angular/core';
import { User } from '../../services/user';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-user-form',
  imports: [FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm implements OnInit {
  user: any = {};
  isEditMode = false;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private userService: User,
    private router: Router
  ) {}

  ngOnInit() {
    const paramId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!paramId;
    if (this.isEditMode) {
      this.id = +paramId!;
      this.userService.getUser(this.id).subscribe((data) => (this.user = data));
    }
  }

  onSubmit() {
    if (this.isEditMode) {
      this.userService
        .updateUser(this.id, this.user)
        .subscribe(() => this.router.navigate(['/']));
      Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'User Update successfully',
        showConfirmButton: false,
        timer: 1500,
      });
    } else {
      this.userService
        .addUser(this.user)
        .subscribe(() => this.router.navigate(['/']));

      Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'User added successfully',
        showConfirmButton: false,
        timer: 1500,
      });
    }
  }
}
