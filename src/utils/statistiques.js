// Fonctions de calcul : filter, reduce, destructuration, gabarits de chaînes.
// Aucune fonction ne modifie le tableau d'origine.
import { activites } from "../data/activites.js";

// Nombre d'activités
export const nombreActivites = (liste = activites) => liste.length;

// Total des places (reduce + destructuration)
export const totalPlaces = (liste = activites) =>
  liste.reduce((total, { places }) => total + places, 0);

// Total des inscrits
export const totalInscrits = (liste = activites) =>
  liste.reduce((total, { inscrits }) => total + inscrits, 0);

// Places restantes
export const placesRestantes = (liste = activites) =>
  totalPlaces(liste) - totalInscrits(liste);

// Une activité est complète quand inscrits >= places
export const estComplete = ({ places, inscrits }) => inscrits >= places;

// Nombre d'activités complètes (filter)
export const activitesCompletes = (liste = activites) =>
  liste.filter(estComplete).length;

// Taux de remplissage en % (arrondi)
export const tauxRemplissage = (liste = activites) =>
  Math.round((totalInscrits(liste) / totalPlaces(liste)) * 100);

// Activité à la une : celle qui a le plus d'inscrits (reduce)
export const activiteALaUne = (liste = activites) =>
  liste.reduce((meilleure, a) => (a.inscrits > meilleure.inscrits ? a : meilleure));

// Mention « Complet » ou « Places disponibles »
export const statut = (activite) =>
  estComplete(activite) ? "Complet" : "Places disponibles";

// Activité d'un jour et d'un créneau donnés (pour le tableau du programme)
export const activiteDuCreneau = (jour, creneau, liste = activites) =>
  liste.find((a) => a.jour === jour && a.creneau === creneau);

// Liste des créneaux sans doublon
export const creneaux = (liste = activites) => [...new Set(liste.map((a) => a.creneau))];

// Texte court d'une activité (gabarit de chaîne)
export const resumeActivite = ({ type, jour, creneau, salle }) =>
  `${type}, jour ${jour} à ${creneau}, ${salle}`;

// Jours restants avant le 18 mars 2027
export const joursRestants = () => {
  const ouverture = new Date(2027, 2, 18); // mois 2 = mars
  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);
  const unJour = 1000 * 60 * 60 * 24;
  return Math.max(0, Math.ceil((ouverture - aujourdhui) / unJour));
};

// Année courante (pour le copyright du pied de page)
export const anneeCourante = () => new Date().getFullYear();
