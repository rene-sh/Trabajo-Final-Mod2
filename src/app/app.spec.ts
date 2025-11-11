import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { RouterOutlet } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';


describe('App', () => {
  let fixture: ComponentFixture<App>;
  let app: App;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, Header, Footer, RouterOutlet, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
    fixture.detectChanges();
  });


  xit('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  xit('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Tenemos los mejores autos de la historia');
  });
  it('should contain footer component', () => {
    const footerEl = fixture.debugElement.query(By.css('app-footer'));
    expect(footerEl).toBeTruthy();
  });
  it('should contain header component', () => {
    const headerEl = fixture.debugElement.query(By.css('app-header'));
    expect(headerEl).toBeTruthy();
  });
});

