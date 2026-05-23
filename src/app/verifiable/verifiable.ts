import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Getuserdata, UserData } from '../getuserdata';
import { SecureDataMask } from '../secure-data-mask/secure-data-mask';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-verifiable',
  imports: [CommonModule, SecureDataMask],
  templateUrl: './verifiable.html',
  styleUrl: './verifiable.css',
})
export class Verifiable implements OnInit {
  credentials$: Observable<UserData[]>;
  loading$: Observable<boolean>;
  error$: Observable<boolean>;

  constructor(private getuseData: Getuserdata) {
    this.credentials$ = this.getuseData.credentials$;
    this.loading$ = this.getuseData.loading$;
    this.error$ = this.getuseData.error$;
  }

  ngOnInit() {
    this.getuseData.fetchCredentials();
  }
}
