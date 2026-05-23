import { Component, Input, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-secure-data-mask',
  imports: [CommonModule],
  template: `
    <span aria-live="polite" aria-atomic="true" role="status">
      {{ revealed ? value : masked }}
    </span>
    <button
      type="button"
      [attr.aria-label]="revealed ? 'Hide sensitive data' : 'Reveal sensitive data'"
      [attr.aria-pressed]="revealed"
      (click)="toggle()"
    >
      {{ revealed ? 'Hide' : 'Tap to Reveal' }}
    </button>
  `,
  styles: [`
    button { padding: 6px 10px; cursor: pointer; margin-left: 8px; }
  `],
})
export class SecureDataMask implements OnDestroy {
  @Input() value = '';

  revealed = false;
  private timer: ReturnType<typeof setTimeout> | null = null;

  get masked(): string {
    const parts = this.value.split('-');
    if (parts.length === 3) {
      return `xxxx-xxxx-${parts[2]}`;
    }
    return 'xxxx-xxxx-xxxx';
  }

  toggle() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    this.revealed = !this.revealed;

    if (this.revealed) {
      this.timer = setTimeout(() => {
        this.revealed = false;
        this.timer = null;
      }, 10000);
    }
  }

  ngOnDestroy() {
    if (this.timer) clearTimeout(this.timer);
  }
}
