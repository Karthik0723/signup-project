import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {

  signupForm: FormGroup;
  pincodeValid: boolean | null = null;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {

    this.signupForm = this.fb.group({

      firstName: ['', [
        Validators.required,
        Validators.pattern(/^[A-Za-z]+$/)
      ]],

      lastName: ['', [
        Validators.required,
        Validators.pattern(/^[A-Za-z]+$/)
      ]],

      email: ['', [
        Validators.required,
        Validators.email
      ]],

      phoneNumber: ['', [
        Validators.required,
        Validators.pattern(/^(\+[1-9][0-9]{12}|[1-9][0-9]{9})$/)
      ]],

      password: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[@#$&!]).+$/)
      ]],

      repeatPassword: ['', [
        Validators.required
      ]],

      pincode: ['', [
        Validators.required,
        Validators.pattern(/^[0-9]{6}$/)
      ]]

    }, {
      validators: this.passwordMatchValidator
    });
  }
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {

    const password = control.get('password')?.value;
    const repeatPassword = control.get('repeatPassword')?.value;

    if (password !== repeatPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }

  checkPincode() {

  const control = this.signupForm.get('pincode');
  const pincode = control?.value;

  this.pincodeValid = null;

  if (!/^[0-9]{6}$/.test(pincode)) {
    return;
  }
  this.userService.validatePincode(pincode).subscribe(response => {

    if (
      response[0].Status === 'Success' &&
      response[0].PostOffice != null
    ) {
      this.pincodeValid = true;
      control?.setErrors(null);
    } else {
      this.pincodeValid = false;
      control?.setErrors({ apiInvalid: true });
    }

  });
}

  submitForm() {

    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    const user = {
      firstName: this.signupForm.value.firstName,
      lastName: this.signupForm.value.lastName,
      email: this.signupForm.value.email,
      phoneNumber: this.signupForm.value.phoneNumber,
      password: this.signupForm.value.password,
      pincode: this.signupForm.value.pincode
    };

    this.userService.registerUser(user).subscribe(response => {

      this.router.navigate(['/confirmation'], {
        state: { id: response.id }
      });

    });
  }
}