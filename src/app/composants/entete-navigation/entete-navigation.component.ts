import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CodeLangue } from '../../modeles/cv.modele';
import { ThemeService } from '../../services/theme.service';
import { TraductionService } from '../../services/traduction.service';

/**
 * Barre de navigation supérieure fixe (Header).
 * Regroupe le monogramme typographique, les liens d'ancrage, le sélecteur
 * multilingue (7 langues avec bascule RTL/LTR), le bouton de thème clair/sombre
 * et le bouton d'impression / export PDF.
 */
@Component({
  selector: 'app-entete-navigation',
  standalone: true,
  templateUrl: './entete-navigation.component.html',
  styleUrl: './entete-navigation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EnteteNavigationComponent {
  protected readonly serviceTraduction = inject(TraductionService);
  protected readonly serviceTheme = inject(ThemeService);

  /** État d'ouverture du menu mobile */
  protected readonly menuMobileOuvert = signal<boolean>(false);

  /** Données réactives du CV dans la langue active */
  protected readonly donnees = this.serviceTraduction.donneesCv;

  /**
   * Sélectionne une nouvelle langue et referme le menu mobile si ouvert.
   */
  protected selectionnerLangue(evenement: Event): void {
    const selecteur = evenement.target as HTMLSelectElement;
    const code = selecteur.value as CodeLangue;
    void this.serviceTraduction.changerLangue(code);
  }

  /**
   * Sélection directe d'une langue depuis les boutons rapides.
   */
  protected choisirLangueDirecte(code: CodeLangue): void {
    void this.serviceTraduction.changerLangue(code);
    this.menuMobileOuvert.set(false);
  }

  /**
   * Bascule l'affichage du menu mobile.
   */
  protected basculerMenuMobile(): void {
    this.menuMobileOuvert.update((ouvert) => !ouvert);
  }

  /**
   * Ferme le menu mobile après clic sur un lien de navigation.
   */
  protected fermerMenuMobile(): void {
    this.menuMobileOuvert.set(false);
  }

  /**
   * Déclenche l'impression native du navigateur avec la feuille @media print optimisée.
   */
  protected imprimerCvPdf(): void {
    window.print();
  }
}
