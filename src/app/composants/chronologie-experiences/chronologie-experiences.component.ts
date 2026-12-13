import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FiltreExperience } from '../../modeles/cv.modele';
import { TraductionService } from '../../services/traduction.service';

/** Segment de texte pouvant être du texte brut ou une URL cliquable */
interface SegmentTexte {
  estLien: boolean;
  contenu: string;
  url?: string;
}

/** Expression régulière détectant les URLs HTTP/HTTPS ou www.* dans les tâches */
const REGEX_URL = /(https?:\/\/[^\s,)]+|www\.[^\s,)]+)/g;

/**
 * Chronologie verticale des expériences professionnelles (du plus récent au plus ancien).
 * Intègre un filtrage par domaine (Tout / Développement & Web / Service clientèle),
 * le pliage/dépliage interactif et le basculement automatique RTL/LTR.
 */
@Component({
  selector: 'app-chronologie-experiences',
  standalone: true,
  templateUrl: './chronologie-experiences.component.html',
  styleUrl: './chronologie-experiences.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChronologieExperiencesComponent {
  private readonly serviceTraduction = inject(TraductionService);

  /** Données complètes du CV dans la langue active */
  protected readonly donnees = this.serviceTraduction.donneesCv;

  /** Filtre actif pour la chronologie */
  protected readonly filtreActif = signal<FiltreExperience>('toutes');

  /** Ensemble des identifiants d'expériences repliées manuellement */
  protected readonly experiencesRepliees = signal<ReadonlySet<string>>(new Set());

  /** Liste filtrée des expériences selon le bouton sélectionné */
  protected readonly experiencesFiltrees = computed(() => {
    const filtre = this.filtreActif();
    const toutes = this.donnees().experiences;

    if (filtre === 'toutes') {
      return toutes;
    }
    return toutes.filter((experience) => experience.categorie === filtre);
  });

  /**
   * Modifie le filtre actif de la chronologie.
   */
  protected definirFiltre(filtre: FiltreExperience): void {
    this.filtreActif.set(filtre);
  }

  /**
   * Indique si une carte d'expérience est actuellement dépliée.
   */
  protected estDepliee(idExperience: string): boolean {
    return !this.experiencesRepliees().has(idExperience);
  }

  /**
   * Alterne l'état plié/déplié d'une expérience donnée.
   */
  protected basculerDetailsExperience(idExperience: string): void {
    this.experiencesRepliees.update((actuel) => {
      const suivant = new Set(actuel);
      if (suivant.has(idExperience)) {
        suivant.delete(idExperience);
      } else {
        suivant.add(idExperience);
      }
      return suivant;
    });
  }

  /**
   * Déplie toutes les expériences visibles.
   */
  protected toutDeplier(): void {
    this.experiencesRepliees.set(new Set());
  }

  /**
   * Replie toutes les expériences pour une lecture synthétique.
   */
  protected toutReplier(): void {
    const tousLesIds = this.donnees().experiences.map((exp) => exp.id);
    this.experiencesRepliees.set(new Set(tousLesIds));
  }

  /**
   * Découpe une phrase de tâche en segments texte/URL pour rendre les adresses web
   * directement cliquables sans recourir à innerHTML.
   */
  protected segmenterTexteAvecLiens(texte: string): SegmentTexte[] {
    const segments: SegmentTexte[] = [];
    let dernierIndex = 0;

    for (const correspondance of texte.matchAll(REGEX_URL)) {
      const indexDebut = correspondance.index ?? 0;
      const urlBrute = correspondance[0];

      // Retire la ponctuation finale éventuelle collée à l'URL
      const urlPropre = urlBrute.replace(/[.;:]+$/, '');
      const ponctuationFinale = urlBrute.slice(urlPropre.length);

      if (indexDebut > dernierIndex) {
        segments.push({
          estLien: false,
          contenu: texte.slice(dernierIndex, indexDebut),
        });
      }

      const urlComplete = urlPropre.startsWith('http') ? urlPropre : `https://${urlPropre}`;
      segments.push({
        estLien: true,
        contenu: urlPropre,
        url: urlComplete,
      });

      if (ponctuationFinale) {
        segments.push({
          estLien: false,
          contenu: ponctuationFinale,
        });
      }

      dernierIndex = indexDebut + urlBrute.length;
    }

    if (dernierIndex < texte.length) {
      segments.push({
        estLien: false,
        contenu: texte.slice(dernierIndex),
      });
    }

    return segments;
  }
}
