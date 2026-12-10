import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, MinValidator, ReactiveFormsModule, Validators } from '@angular/forms';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-task1',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './task1.html',
  styleUrl: './task1.css',
})
export class Task1 {
  fb = inject(FormBuilder)
  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    secndName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPasswords: ['', [Validators.required, Validators.minLength(6)]],
  })
  /** */
  passwordCheck() {
    return this.form.controls.password.value !== this.form.controls.confirmPasswords.value
  }
  submit() {
    // console.log('submit')
    // console.log(this.form.controls.name.errors)
    this.form.markAllAsTouched()
    if (this.form.invalid) {
      return
    }

    const form2 = {
      name: this.form.controls.name.value,
      secndName: this.form.controls.secndName.value,
      email: this.form.controls.email.value,
    }
    console.log(form2);

    this.form.reset()
  }
}
