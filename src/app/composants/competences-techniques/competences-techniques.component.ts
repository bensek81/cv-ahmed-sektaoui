import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TraductionService } from '../../services/traduction.service';

/**
 * Section des connaissances informatiques organisées par domaines techniques
 * (Systèmes d'exploitation, Langages, Développement Web, Administration BDD,
 * Environnements de développement, Conception, Bases de données, Bureautique).
 */
@Component({
  selector: 'app-competences-techniques',
  standalone: true,
  templateUrl: './competences-techniques.component.html',
  styleUrl: './competences-techniques.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompetencesTechniquesComponent {
  private readonly serviceTraduction = inject(TraductionService);

  /** Données réactives du CV */
  protected readonly donnees = this.serviceTraduction.donneesCv;
}
