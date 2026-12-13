/**
 * Modèles de données strictement typés pour le CV interactif multilingue.
 * Toutes les clés correspondent fidèlement à la structure des fichiers JSON i18n.
 */

/** Codes de langue pris en charge par l'application */
export type CodeLangue = 'fr' | 'ar' | 'en' | 'es' | 'de' | 'it' | 'pt';

/** Sens d'écriture du document selon la langue active */
export type DirectionEcriture = 'ltr' | 'rtl';

/** Thème visuel disponible (clair par défaut ou sombre) */
export type ThemeVisuel = 'clair' | 'sombre';

/** Catégorie de filtre pour la chronologie des expériences */
export type FiltreExperience = 'toutes' | 'developpement' | 'relationClient';

/** Métadonnées d'une langue affichée dans le sélecteur */
export interface OptionLangue {
  code: CodeLangue;
  nomNatif: string;
  codeCourt: string;
  direction: DirectionEcriture;
}

/** Informations d'identité et coordonnées cliquables */
export interface IdentiteCv {
  nomComplet: string;
  titreProfessionnel: string;
  sousTitreEditorial: string;
  statutDisponibilite: string;
  telephoneAffiche: string;
  telephoneLien: string;
  whatsappLien: string;
  email: string;
  adresse: string;
  initiales: string;
}

/** Indicateurs synthétiques affichés dans l'en-tête éditorial */
export interface IndicateurCle {
  valeur: string;
  libelle: string;
}

/** Langue parlée et niveau éventuel (ex. TOEIC : 825) */
export interface LangueParlee {
  langue: string;
  precision?: string;
}

/** Domaine de connaissances informatiques et liste de technologies */
export interface DomaineCompetence {
  id: string;
  titre: string;
  elements: string[];
}

/** Expérience professionnelle détaillée dans la chronologie */
export interface ExperienceProfessionnelle {
  id: string;
  poste: string;
  entreprise: string;
  lieu: string;
  periode: string;
  categorie: 'developpement' | 'relationClient';
  technologies?: string[];
  etiquetteTechnologies?: string;
  taches: string[];
}

/** Autre expérience significative */
export interface AutreExperience {
  poste: string;
  organisme: string;
  lieu: string;
  periode: string;
}

/** Formation universitaire ou cours complémentaire */
export interface FormationAcademique {
  intitule: string;
  etablissement: string;
  lieu: string;
  periode: string;
}

/** Libellés de la barre de navigation fixe */
export interface LibellesNavigation {
  profil: string;
  competences: string;
  experiences: string;
  formations: string;
  contact: string;
  ouvrirMenu: string;
  fermerMenu: string;
}

/** Libellés des boutons, filtres et sections d'interface */
export interface LibellesInterface {
  boutonImprimerPdf: string;
  boutonModeSombre: string;
  boutonModeClair: string;
  selecteurLangueLibelle: string;
  actionAppeler: string;
  actionWhatsapp: string;
  actionEmail: string;
  titreSommaireCompetences: string;
  titreLanguesParlees: string;
  titreConnaissancesInformatiques: string;
  sousTitreConnaissances: string;
  titreExperiencesTravail: string;
  sousTitreExperiences: string;
  filtreToutes: string;
  filtreDeveloppement: string;
  filtreRelationClient: string;
  boutonToutDeplier: string;
  boutonToutReplier: string;
  titreAutreExperience: string;
  titreFormation: string;
  sousTitreFormation: string;
  titreContactDirect: string;
  badgeSansPhoto: string;
}

/** Mentions de pied de page et mentions légales */
export interface PiedDePageCv {
  mentionReferences: string;
  mentionsLegales: string;
  droitsReserves: string;
}

/** Structure complète d'un fichier de traduction JSON i18n */
export interface DonneesCv {
  codeLangue: CodeLangue;
  direction: DirectionEcriture;
  metaTitre: string;
  metaDescription: string;
  navigation: LibellesNavigation;
  interface: LibellesInterface;
  identite: IdentiteCv;
  indicateurs: IndicateurCle[];
  sommaireCompetences: string[];
  languesParlees: LangueParlee[];
  domainesInformatiques: DomaineCompetence[];
  experiences: ExperienceProfessionnelle[];
  autreExperience: AutreExperience;
  formations: FormationAcademique[];
  piedDePage: PiedDePageCv;
}
