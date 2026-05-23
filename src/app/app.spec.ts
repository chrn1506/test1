import { TestBed } from '@angular/core/testing';
import { BehaviorSubject } from 'rxjs';
import { App } from './app';
import { Getuserdata, UserData } from './getuserdata';

describe('App', () => {
  beforeEach(async () => {
    const serviceSpy = jasmine.createSpyObj<Getuserdata>('Getuserdata', ['fetchCredentials'], {
      credentials$: new BehaviorSubject<UserData[]>([]).asObservable(),
      loading$: new BehaviorSubject<boolean>(false).asObservable(),
      error$: new BehaviorSubject<boolean>(false).asObservable(),
    });

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: Getuserdata, useValue: serviceSpy }],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render verifiable component', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-verifiable')).toBeTruthy();
  });
});
