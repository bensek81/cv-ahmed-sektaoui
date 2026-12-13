import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import donneesFrancais from '../../i18n/fr.json';
import {
  CodeLangue,
  DirectionEcriture,
  DonneesCv,
  OptionLangue,
} from '../modeles/cv.modele';

/** Clé de persistance locale pour mémoriser la langue choisie par le visiteur */
const CLE_STOCKAGE_LANGUE = 'cv_ahmed_sektaoui_langue';

/** Liste ordonnée des 7 langues disponibles dans le sélecteur */
export const LANGUES_DISPONIBLES: readonly OptionLangue[] = [
  { code: 'fr', nomNatif: 'Français', codeCourt: 'FR', direction: 'ltr' },
  { code: 'ar', nomNatif: 'العربية', codeCourt: 'AR', direction: 'rtl' },
  { code: 'en', nomNatif: 'English', codeCourt: 'EN', direction: 'ltr' },
  { code: 'es', nomNatif: 'Español', codeCourt: 'ES', direction: 'ltr' },
  { code: 'de', nomNatif: 'Deutsch', codeCourt: 'DE', direction: 'ltr' },
  { code: 'it', nomNatif: 'Italiano', codeCourt: 'IT', direction: 'ltr' },
  { code: 'pt', nomNatif: 'Português', codeCourt: 'PT', direction: 'ltr' },
];

/**
 * Service de gestion multilingue basé sur les Signals Angular.
 * Charge instantanément les fichiers JSON locaux i18n sans rechargement de page
 * et pilote automatiquement la direction RTL (arabe) ou LTR (autres langues).
 */
@Injectable({ providedIn: 'root' })
export class TraductionService {
  private readonly document = inject(DOCUMENT);
  private readonly serviceTitre = inject(Title);
  private readonly serviceMeta = inject(Meta);

  /** Cache mémoire pour éviter de recharger un fichier JSON déjà importé */
  private readonly cacheTraductions = new Map<CodeLangue, DonneesCv>([
    ['fr', donneesFrancais as DonneesCv],
  ]);

  /** Signal interne de la langue active (Français par défaut) */
  private readonly signalLangueActive = signal<CodeLangue>('fr');

  /** Signal interne contenant l'intégralité des données du CV traduit */
  private readonly signalDonneesCv = signal<DonneesCv>(donneesFrancais as DonneesCv);

  /** Signal indiquant si un fichier de langue est en cours de chargement asynchrone */
  private readonly signalChargement = signal<boolean>(false);

  /** Lecture seule de la liste des langues supportées */
  readonly languesDisponibles = LANGUES_DISPONIBLES;

  /** Lecture seule du code langue actuellement sélectionné */
  readonly langueActive = this.signalLangueActive.asReadonly();

  /** Lecture seule des données complètes du CV dans la langue active */
  readonly donneesCv = this.signalDonneesCv.asReadonly();

  /** Lecture seule de l'état de chargement */
  readonly chargementEnCours = this.signalChargement.asReadonly();

  /** Direction calculée dynamiquement : 'rtl' pour l'arabe, 'ltr' sinon */
  readonly directionEcriture = computed<DirectionEcriture>(() =>
    this.signalLangueActive() === 'ar' ? 'rtl' : 'ltr'
  );

  /** Indique si la mise en page actuelle est en mode droite à gauche */
  readonly estRtl = computed<boolean>(() => this.directionEcriture() === 'rtl');

  constructor() {
    this.restaurerLangueSauvegardee();

    // Synchronise automatiquement les attributs HTML (lang, dir) et les balises SEO
    effect(() => {
      const donnees = this.signalDonneesCv();
      const direction = this.directionEcriture();
      const code = this.signalLangueActive();

      this.appliquerAttributsDocument(code, direction, donnees);
    });
  }

  /**
   * Bascule vers la langue demandée en chargeant son fichier JSON local i18n.
   * La mise à jour est immédiate via Signal, sans aucun rechargement de page.
   */
  async changerLangue(code: CodeLangue): Promise<void> {
    if (code === this.signalLangueActive() && this.cacheTraductions.has(code)) {
      return;
    }

    // Utilisation directe du cache mémoire si la langue a déjà été chargée
    const traductionEnCache = this.cacheTraductions.get(code);
    if (traductionEnCache) {
      this.signalLangueActive.set(code);
      this.signalDonneesCv.set(traductionEnCache);
      this.sauvegarderPreferenceLangue(code);
      return;
    }

    this.signalChargement.set(true);
    try {
      const donneesChargees = await this.importerFichierJsonLangue(code);
      this.cacheTraductions.set(code, donneesChargees);
      this.signalLangueActive.set(code);
      this.signalDonneesCv.set(donneesChargees);
      this.sauvegarderPreferenceLangue(code);
    } finally {
      this.signalChargement.set(false);
    }
  }

  /**
   * Importe dynamiquement le fichier JSON correspondant au code langue.
   * Chaque import explicite permet au compilateur d'isoler chaque langue en chunk léger.
   */
  private async importerFichierJsonLangue(code: CodeLangue): Promise<DonneesCv> {
    switch (code) {
      case 'ar':
        return (await import('../../i18n/ar.json')).default as DonneesCv;
      case 'en':
        return (await import('../../i18n/en.json')).default as DonneesCv;
      case 'es':
        return (await import('../../i18n/es.json')).default as DonneesCv;
      case 'de':
        return (await import('../../i18n/de.json')).default as DonneesCv;
      case 'it':
        return (await import('../../i18n/it.json')).default as DonneesCv;
      case 'pt':
        return (await import('../../i18n/pt.json')).default as DonneesCv;
      case 'fr':
      default:
        return donneesFrancais as DonneesCv;
    }
  }

  /**
   * Met à jour les attributs `lang` et `dir` sur `<html>`, ainsi que le titre et la description.
   */
  private appliquerAttributsDocument(
    code: CodeLangue,
    direction: DirectionEcriture,
    donnees: DonneesCv
  ): void {
    const racineHtml = this.document.documentElement;
    racineHtml.setAttribute('lang', code);
    racineHtml.setAttribute('dir', direction);
    this.serviceTitre.setTitle(donnees.metaTitre);
    this.serviceMeta.updateTag({ name: 'description', content: donnees.metaDescription });
  }

  /**
   * Restaure la dernière langue choisie dans localStorage si elle est valide.
   */
  private restaurerLangueSauvegardee(): void {
    try {
      const codeSauvegarde = localStorage.getItem(CLE_STOCKAGE_LANGUE) as CodeLangue | null;
      const estValide = this.languesDisponibles.some((item) => item.code === codeSauvegarde);
      if (codeSauvegarde && estValide && codeSauvegarde !== 'fr') {
        void this.changerLangue(codeSauvegarde);
      }
    } catch {
      // Ignore les erreurs d'accès au stockage en navigation privée stricte
    }
  }

  /**
   * Enregistre la langue active localement pour les prochaines visites.
   */
  private sauvegarderPreferenceLangue(code: CodeLangue): void {
    try {
      localStorage.setItem(CLE_STOCKAGE_LANGUE, code);
    } catch {
      // Silencieux si localStorage est indisponible
    }
  }
}
