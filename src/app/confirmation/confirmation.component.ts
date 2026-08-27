import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [],
  templateUrl: './confirmation.component.html',
  styleUrl: './confirmation.component.css'
})
export class ConfirmationComponent {

  user: any;

  constructor(
    private router: Router,
    private userService: UserService
  ) {

    const navigation = this.router.getCurrentNavigation();
    const id = navigation?.extras.state?.['id'];

    if (id) {
      this.userService.getUser(id).subscribe(response => {
        this.user = response;
      });
    }
  }
}