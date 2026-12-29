import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login-dialog',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  template: `
    <div class="flex items-center justify-between px-6 pt-5 pb-1">
      <h1 mat-dialog-title class="m-0! p-0! text-xl! font-semibold! text-slate-900">Sign in</h1>
      <button
        type="button"
        matIconButton
        mat-dialog-close
        aria-label="Close login dialog"
        class="inline-flex! items-center! justify-center! text-slate-500!"
      >
        <i class="fa-solid fa-xmark text-base leading-none" aria-hidden="true"></i>
      </button>
    </div>

    <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
      <mat-dialog-content class="px-6! pt-4! pb-2!">
        @if (loginFailed()) {
          <div
            role="alert"
            class="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <i
              class="fa-solid fa-circle-exclamation shrink-0 text-base text-red-600"
              aria-hidden="true"
            ></i>
            <span>Login failed. Invalid username or password.</span>
          </div>
        }

        <div class="flex flex-col gap-3">
          <mat-form-field appearance="outline" class="w-full" subscriptSizing="dynamic">
            <mat-label>Username</mat-label>
            <i matTextPrefix class="fa-solid fa-user mr-2 text-slate-400" aria-hidden="true"></i>
            <input
              matInput
              type="text"
              id="login-username"
              name="username"
              formControlName="username"
              autocomplete="username"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              enterkeyhint="next"
              required
              cdkFocusInitial
            />
          </mat-form-field>

          <mat-form-field appearance="outline" class="w-full" subscriptSizing="dynamic">
            <mat-label>Password</mat-label>
            <i matTextPrefix class="fa-solid fa-lock mr-2 text-slate-400" aria-hidden="true"></i>
            <input
              matInput
              [type]="showPassword() ? 'text' : 'password'"
              id="login-password"
              name="password"
              formControlName="password"
              autocomplete="current-password"
              inputmode="numeric"
              enterkeyhint="done"
              required
            />
            <button
              type="button"
              matIconButton
              matSuffix
              (click)="togglePasswordVisibility()"
              [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
              [attr.aria-pressed]="showPassword()"
              class="mr-1 inline-flex! items-center! justify-center! text-slate-500!"
            >
              <i
                class="fa-solid text-base leading-none"
                [class.fa-eye]="!showPassword()"
                [class.fa-eye-slash]="showPassword()"
                aria-hidden="true"
              ></i>
            </button>
          </mat-form-field>
        </div>
      </mat-dialog-content>

      <mat-dialog-actions align="end" class="px-6! pt-4! pb-5! gap-2">
        <button type="button" matButton mat-dialog-close>Cancel</button>
        <button type="submit" matButton="filled" class="min-h-11! px-5!">
          <i class="fa-solid fa-right-to-bracket mr-2" aria-hidden="true"></i>
          Log in
        </button>
      </mat-dialog-actions>
    </form>
  `,
})
export class LoginDialog {
  private readonly dialogRef = inject(MatDialogRef<LoginDialog>);
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly authService = inject(AuthService);

  protected readonly loginFailed = signal(false);
  protected readonly showPassword = signal(false);

  protected readonly form = this.fb.group({
    username: [''],
    password: [''],
  });

  protected togglePasswordVisibility(): void {
    this.showPassword.update((visible) => !visible);
  }

  protected onSubmit(): void {
    const result = this.authService.login(this.form.getRawValue());
    if (result.success) {
      this.loginFailed.set(false);
      this.dialogRef.close(true);
      return;
    }

    this.loginFailed.set(true);
  }
}
