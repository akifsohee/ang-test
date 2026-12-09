import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-hello',
  templateUrl: './hello.html',
  styleUrl: './hello.css',
})
export class Hello {
  count = signal(0);

  increment() {
    this.count.update(n => n + 1);
  }
}