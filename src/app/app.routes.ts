import { Routes } from '@angular/router';
import { ConfirmationComponent } from './confirmation/confirmation.component';
import { SignupComponent } from './signup/signup.component';

export const routes: Routes = [
  {
    path: '',
    component: SignupComponent
  },
  {
    path: 'confirmation',
    component: ConfirmationComponent
  }
];