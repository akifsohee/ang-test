import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  template: `<main class="page-shell">
  <section class="login-card" aria-labelledby="login-title">
    <div class="brand-mark" aria-hidden="true">A</div>

    @if (signedInAs) {
      <div class="welcome-state" role="status">
        <span class="eyebrow">YOU'RE SIGNED IN</span>
        <h1 id="login-title">Welcome back.</h1>
        <p class="intro">You’re signed in as <strong>{{ signedInAs }}</strong>.</p>
        <button class="primary-button" type="button" (click)="signOut()">Sign out</button>
      </div>
    } @else {
      <span class="eyebrow">WELCOME BACK</span>
      <h1 id="login-title">Sign in to your account</h1>
      <p class="intro">Enter your details below to continue.</p>

      <form (ngSubmit)="signIn()" #loginForm="ngForm">
        <label for="email">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autocomplete="username"
          [(ngModel)]="email"
          required
          email
        />

        <div class="password-label">
          <label for="password">Password</label>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Enter your password"
          autocomplete="current-password"
          [(ngModel)]="password"
          required
          minlength="6"
        />

        <button class="primary-button" type="submit" [disabled]="loginForm.invalid">
          Sign in <span aria-hidden="true">→</span>
        </button>
      </form>

      <p class="note">Demo only · No credentials are sent or verified.</p>
    }
  </section>
  <footer>Simple sign in for your Angular app</footer>
</main>
`,
})
export class App {
  email = '';
  password = '';
  signedInAs = '';

  signIn(): void {
    this.signedInAs = this.email.trim();
  }

  signOut(): void {
    this.signedInAs = '';
    this.password = '';
  }
}
