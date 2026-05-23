import { Component } from '@angular/core';
import { Verifiable } from './verifiable/verifiable';

@Component({
  selector: 'app-root',
  imports: [Verifiable],
  template: `<app-verifiable />`,
})
export class App {}
