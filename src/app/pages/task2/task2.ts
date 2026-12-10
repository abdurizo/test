import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-task2',
  imports: [ReactiveFormsModule],
  templateUrl: './task2.html',
  styleUrl: './task2.css',
})
export class Task2 {
  fb = inject(FormBuilder)
  subjectArr = ['Matematika', 'Fizika', 'Informatika', 'Ingliz til']
  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    secondName: ['', Validators.required],
    class: ['', Validators.required],
    tel: ['+998', [Validators.required, Validators.pattern(/^\+998\d{9}$/), Validators.maxLength(13)]],
    subjects: this.fb.array([
      this.fb.control(false),
      this.fb.control(false),
      this.fb.control(false),
      this.fb.control(false),
    ],Validators.required),
    comment: '',
  })
  get subjects() {
    return this.form.get('subjects') as FormArray
  }
  /** */
  sudmitStudentForm() {
    this.form.markAllAsTouched()
    if (this.form.invalid) {
      return
    }
    const rawSubjects = this.form.getRawValue().subjects
    const selectedSubjects = this.subjectArr.filter((subject, index) => {
      return rawSubjects[index] === true
    })
    console.log(this.form.value);
    
  }
}
