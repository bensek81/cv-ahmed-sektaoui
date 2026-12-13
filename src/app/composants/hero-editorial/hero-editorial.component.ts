import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TraductionService } from '../../services/traduction.service';

/**
 * En-tête éditorial principal (Hero) sans photo ni avatar.
 * Met en valeur la typographie, les indicateurs clés, les coordonnées directes
 * cliquables (téléphone, WhatsApp, e-mail, localisation), le sommaire des
 * compétences et les langues parlées.
 */
@Component({
  selector: 'app-hero-editorial',
  standalone: true,
  templateUrl: './hero-editorial.component.html',
  styleUrl: './hero-editorial.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroEditorialComponent {
  private readonly serviceTraduction = inject(TraductionService);

  /** Signal contenant les données traduites du CV */
  protected readonly donnees = this.serviceTraduction.donneesCv;
}
