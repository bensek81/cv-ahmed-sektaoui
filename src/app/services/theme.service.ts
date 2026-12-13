import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { ThemeVisuel } from '../modeles/cv.modele';

/** Clé de persistance locale pour le thème visuel (clair par défaut) */
const CLE_STOCKAGE_THEME = 'cv_ahmed_sektaoui_theme';

/**
 * Service de gestion du thème visuel (Clair par défaut / Mode Sombre).
 * Utilise un Signal réactif et applique l'attribut `data-theme` sur la balise `<html>`.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  /** Signal du thème courant — initialisé en thème clair selon le cahier des charges */
  private readonly signalThemeActif = signal<ThemeVisuel>(this.lireThemeInitial());

  /** Lecture seule du thème actif */
  readonly themeActif = this.signalThemeActif.asReadonly();

  /** Indicateur booléen pratique pour les templates */
  readonly estModeSombre = computed<boolean>(() => this.signalThemeActif() === 'sombre');

  constructor() {
    effect(() => {
      const theme = this.signalThemeActif();
      this.document.documentElement.setAttribute('data-theme', theme);
      this.sauvegarderTheme(theme);
    });
  }

  /**
   * Alterne entre le thème clair et le thème sombre.
   */
  basculerTheme(): void {
    this.signalThemeActif.update((actuel) => (actuel === 'clair' ? 'sombre' : 'clair'));
  }

  /**
   * Force un thème explicite.
   */
  definirTheme(theme: ThemeVisuel): void {
    this.signalThemeActif.set(theme);
  }

  /**
   * Lit le thème enregistré dans localStorage ou retourne 'clair' par défaut.
   */
  private lireThemeInitial(): ThemeVisuel {
    try {
      const valeur = localStorage.getItem(CLE_STOCKAGE_THEME);
      return valeur === 'sombre' ? 'sombre' : 'clair';
    } catch {
      return 'clair';
    }
  }

  /**
   * Sauvegarde le choix du visiteur dans localStorage.
   */
  private sauvegarderTheme(theme: ThemeVisuel): void {
    try {
      localStorage.setItem(CLE_STOCKAGE_THEME, theme);
    } catch {
      // Silencieux si localStorage est indisponible
    }
  }
}
