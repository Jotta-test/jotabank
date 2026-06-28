import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss',
})
export class SignupComponent {
  private fb     = inject(FormBuilder);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    name:     ['', [Validators.required, Validators.minLength(3)]],
    cpf:      ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    email:    ['', [Validators.required, Validators.email]],
    phone:    ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  loading = signal(false);
  error   = signal('');

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    // Será integrado ao backend na próxima fase
    this.router.navigate(['/auth/login']);
  }

  hasError(name: keyof ReturnType<typeof this.form.getRawValue>) {
    const f = this.form.get(name)!;
    return f.invalid && f.touched;
  }
}
