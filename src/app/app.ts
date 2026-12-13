import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ChronologieExperiencesComponent } from './composants/chronologie-experiences/chronologie-experiences.component';
import { CompetencesTechniquesComponent } from './composants/competences-techniques/competences-techniques.component';
import { EnteteNavigationComponent } from './composants/entete-navigation/entete-navigation.component';
import { FormationsPiedPageComponent } from './composants/formations-pied-page/formations-pied-page.component';
import { HeroEditorialComponent } from './composants/hero-editorial/hero-editorial.component';
import { TraductionService } from './services/traduction.service';

/**
 * Composant racine du portfolio / CV interactif d'Ahmed Sektaoui.
 * Orchestre la structure modulaire et propage la direction RTL/LTR.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    EnteteNavigationComponent,
    HeroEditorialComponent,
    CompetencesTechniquesComponent,
    ChronologieExperiencesComponent,
    FormationsPiedPageComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly serviceTraduction = inject(TraductionService);
}
