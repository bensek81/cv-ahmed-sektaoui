import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TraductionService } from '../../services/traduction.service';

/**
 * Section regroupant l'autre expérience significative, les formations universitaires
 * et cours complémentaires, ainsi que le pied de page éditorial avec la mention
 * « Références fournies sur demande » et les mentions légales traduites.
 */
@Component({
  selector: 'app-formations-pied-page',
  standalone: true,
  templateUrl: './formations-pied-page.component.html',
  styleUrl: './formations-pied-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormationsPiedPageComponent {
  private readonly serviceTraduction = inject(TraductionService);

  /** Signal contenant les données traduites du CV */
  protected readonly donnees = this.serviceTraduction.donneesCv;
}
