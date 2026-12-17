import {
  nombreActivites, totalPlaces, placesRestantes, activitesCompletes, tauxRemplissage,
} from "../utils/statistiques.js";

function ChiffresCles() {
  const chiffres = [
    { libelle: "activités", valeur: nombreActivites() },
    { libelle: "places", valeur: totalPlaces() },
    { libelle: "places restantes", valeur: placesRestantes() },
    { libelle: "activités complètes", valeur: activitesCompletes() },
    { libelle: "de remplissage", valeur: `${tauxRemplissage()} %` },
  ];

  return (
    <section className="contenu">
      <h2>Chiffres clés</h2>
      <ul className="chiffres">
        {chiffres.map(({ libelle, valeur }) => (
          <li key={libelle}>
            <strong>{valeur}</strong>
            <span>{libelle}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ChiffresCles;
