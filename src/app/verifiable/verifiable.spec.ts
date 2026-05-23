import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BehaviorSubject } from 'rxjs';

import { Verifiable } from './verifiable';
import { Getuserdata, UserData } from '../getuserdata';

describe('Verifiable', () => {
  let fixture: ComponentFixture<Verifiable>;
  let credentials$: BehaviorSubject<UserData[]>;
  let loading$: BehaviorSubject<boolean>;
  let error$: BehaviorSubject<boolean>;

  const mockCredential: UserData = {
    userName: 'charan',
    maskedValue: '1234-1234-1234',
    userID: '298347',
  };

  beforeEach(async () => {
    credentials$ = new BehaviorSubject<UserData[]>([]);
    loading$ = new BehaviorSubject<boolean>(false);
    error$ = new BehaviorSubject<boolean>(false);

    const serviceSpy = jasmine.createSpyObj<Getuserdata>('Getuserdata', ['fetchCredentials'], {
      credentials$: credentials$.asObservable(),
      loading$: loading$.asObservable(),
      error$: error$.asObservable(),
    });

    await TestBed.configureTestingModule({
      imports: [Verifiable],
      providers: [{ provide: Getuserdata, useValue: serviceSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(Verifiable);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show loading state', () => {
    loading$.next(true);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Loading credentials');
  });

  it('should show error state', () => {
    error$.next(true);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Failed to load');
  });

  it('should show empty state', () => {
    credentials$.next([]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('No credentials found');
  });

  it('should render credential card with masked value', () => {
    credentials$.next([mockCredential]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('charan');
    expect(fixture.nativeElement.textContent).toContain('xxxx-xxxx-1234');
  });
});
