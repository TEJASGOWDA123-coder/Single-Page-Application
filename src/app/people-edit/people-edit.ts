import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PeopleService } from '../services/people.service';
import { Person } from '../models/person';

@Component({
  selector: 'app-people-edit',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './people-edit.html',
  styleUrl: './people-edit.css',
})
export class PeopleEdit implements OnInit {
  editForm!: FormGroup;
  personId!: number;
  person: Person | undefined;
  isNewPerson = false;

  constructor(
    private fb: FormBuilder,
    private peopleService: PeopleService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.editForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[\d\s\-()]+$/)]],
      age: ['', [Validators.required, Validators.min(1), Validators.max(150)]]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam === 'new') {
      this.isNewPerson = true;
    } else {
      this.personId = +idParam!;
      this.person = this.peopleService.getPersonById(this.personId);
      if (this.person) {
        this.editForm.patchValue(this.person);
      } else {
        this.router.navigate(['/people']);
      }
    }
  }

  onSubmit(): void {
    if (this.editForm.valid) {
      const formValue = this.editForm.value;
      
      if (this.isNewPerson) {
        this.peopleService.addPerson(formValue);
      } else {
        this.peopleService.updatePerson(this.personId, formValue);
      }
      
      this.router.navigate(['/people']);
    } else {
      this.markFormGroupTouched();
    }
  }

  cancel(): void {
    this.router.navigate(['/people']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.editForm.controls).forEach(key => {
      const control = this.editForm.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.editForm.get(fieldName);
    if (field?.hasError('required')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    if (field?.hasError('email')) {
      return 'Invalid email format';
    }
    if (field?.hasError('minlength')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${field.errors?.['minlength'].requiredLength} characters`;
    }
    if (field?.hasError('min') || field?.hasError('max')) {
      return 'Age must be between 1 and 150';
    }
    if (field?.hasError('pattern')) {
      return 'Invalid phone format';
    }
    return '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.editForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}
