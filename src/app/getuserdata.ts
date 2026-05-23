import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

export interface UserData {
  userName: string;
  maskedValue: string;
  userID: string;
}

@Injectable({ providedIn: 'root' })
export class Getuserdata {
  private _credentials = new BehaviorSubject<UserData[]>([]);
  private _loading = new BehaviorSubject<boolean>(false);
  private _error = new BehaviorSubject<boolean>(false);

  credentials$ = this._credentials.asObservable();
  loading$ = this._loading.asObservable();
  error$ = this._error.asObservable();

  constructor(private http: HttpClient) {}

  fetchCredentials() {
    this._loading.next(true);
    this._error.next(false);

    this.http.get<UserData[]>('/api/credentials').subscribe({
      next: (data) => {
        this._credentials.next(data);
        this._loading.next(false);
      },
      error: () => {
        this._error.next(true);
        this._loading.next(false);
      },
    });
  }
}
