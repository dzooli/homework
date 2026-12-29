import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [MatButtonModule, MatDialogModule],
  template: `
    <main
      class="flex min-h-dvh items-center justify-center bg-linear-to-br from-slate-50 via-white to-slate-100 p-6"
    >
      <div
        class="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-10 text-center shadow-sm"
      >
        @if (authService.isAuthenticated()) {
          <div
            class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50"
          >
            <i class="fa-solid fa-circle-check text-3xl text-emerald-600" aria-hidden="true"></i>
          </div>

          <div role="status" aria-live="polite" class="mt-5">
            <h1 class="text-2xl font-semibold tracking-tight text-slate-900">Login successful!</h1>
            <p class="mt-2 text-sm text-slate-600">
              Welcome back,
              <span class="font-semibold text-slate-900">{{ authService.authenticatedUsername() }}</span>.
            </p>
          </div>

          <button
            type="button"
            matButton="outlined"
            (click)="logout()"
            class="mt-8 min-h-12! rounded-xl! px-6!"
          >
            <i class="fa-solid fa-right-from-bracket mr-2" aria-hidden="true"></i>
            Log out
          </button>
        } @else {
          <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
            <i class="fa-solid fa-shield-halved text-2xl text-blue-600" aria-hidden="true"></i>
          </div>

          <h1 class="mt-5 text-3xl font-semibold tracking-tight text-slate-900">Welcome</h1>
          <p class="mt-2 text-sm text-slate-500">Sign in to continue.</p>

          <button
            type="button"
            matButton="filled"
            (click)="openLoginDialog()"
            class="mt-8 w-full min-h-14! rounded-xl! text-base! font-medium!"
          >
            <i class="fa-solid fa-right-to-bracket mr-2.5" aria-hidden="true"></i>
            Log in
          </button>
        }
      </div>
    </main>
  `,
})
export class App {
  private readonly dialog = inject(MatDialog);
  protected readonly authService = inject(AuthService);

  protected async openLoginDialog(): Promise<void> {
    const { LoginDialog } = await import('./auth/login-dialog');
    this.dialog.open(LoginDialog, {
      width: '100%',
      maxWidth: '420px',
    });
  }

  protected logout(): void {
    this.authService.logout();
  }
}
