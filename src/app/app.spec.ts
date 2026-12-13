import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { CodeLangue } from './modeles/cv.modele';
import { TraductionService } from './services/traduction.service';

describe('App (CV Ahmed Sektaoui)', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it("doit créer l'application principale", () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('doit afficher Ahmed Sektaoui en français (LTR) et remplacer SMMA par Freelance', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const contenuDom = fixture.nativeElement as HTMLElement;

    expect(contenuDom.querySelector('h1')?.textContent).toContain('Ahmed Sektaoui');
    expect(contenuDom.textContent).toContain('Freelance');
    expect(contenuDom.textContent).not.toContain('SMMA');
    expect(contenuDom.querySelector('.enveloppe-application')?.getAttribute('dir')).toBe('ltr');
  });

  it('doit basculer en arabe avec la direction RTL et traduire les 7 langues', async () => {
    const fixture = TestBed.createComponent(App);
    const serviceTraduction = TestBed.inject(TraductionService);

    await serviceTraduction.changerLangue('ar');
    fixture.detectChanges();
    await fixture.whenStable();

    const contenuDom = fixture.nativeElement as HTMLElement;
    expect(contenuDom.querySelector('.enveloppe-application')?.getAttribute('dir')).toBe('rtl');
    expect(contenuDom.querySelector('h1')?.textContent).toContain('أحمد سكتاوي');

    const autresLangues: CodeLangue[] = ['en', 'es', 'de', 'it', 'pt', 'fr'];
    for (const langue of autresLangues) {
      await serviceTraduction.changerLangue(langue);
      expect(serviceTraduction.directionEcriture()).toBe('ltr');
      expect(serviceTraduction.donneesCv().experiences[0]?.poste).toContain('Freelance');
    }
  });
});
