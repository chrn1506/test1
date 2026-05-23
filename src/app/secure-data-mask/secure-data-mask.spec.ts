import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { SecureDataMask } from './secure-data-mask';

describe('SecureDataMask', () => {
  let component: SecureDataMask;
  let fixture: ComponentFixture<SecureDataMask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecureDataMask],
    }).compileComponents();

    fixture = TestBed.createComponent(SecureDataMask);
    component = fixture.componentInstance;
    component.value = '1234-1234-5678';
    fixture.detectChanges();
  });

  it('should render masked by default', () => {
    expect(fixture.nativeElement.textContent).toContain('xxxx-xxxx-5678');
    expect(fixture.nativeElement.textContent).not.toContain('1234-1234-5678');
  });

  it('should reveal on click and re-mask after 10 seconds', fakeAsync(() => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    button.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('1234-1234-5678');
    expect(button.getAttribute('aria-pressed')).toBe('true');

    tick(10000);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('xxxx-xxxx-5678');
    expect(fixture.nativeElement.textContent).not.toContain('1234-1234-5678');
    expect(button.getAttribute('aria-pressed')).toBe('false');
  }));

  it('should clear previous timer when reveal is clicked multiple times', fakeAsync(() => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    button.click();
    fixture.detectChanges();
    tick(5000);

    // click again — resets the 10s timer
    button.click();
    fixture.detectChanges();
    // hide immediately on second click (toggle off)
    expect(fixture.nativeElement.textContent).toContain('xxxx-xxxx-5678');

    tick(10000);
    fixture.detectChanges();
    // no stale timer fires
    expect(fixture.nativeElement.textContent).toContain('xxxx-xxxx-5678');
  }));
});
