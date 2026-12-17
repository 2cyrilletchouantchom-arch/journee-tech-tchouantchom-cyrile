import { activiteALaUne, statut, resumeActivite } from "../utils/statistiques.js";

function ActiviteUne() {
  const activite = activiteALaUne();
  const { titre, inscrits, places } = activite;

  return (
    <section id="une" className="contenu une">
      <h2>Activité à la une</h2>
      <h3>{titre}</h3>
      <p>{resumeActivite(activite)}</p>
      <p>{inscrits} inscrits sur {places} places</p>
      <p className="statut">{statut(activite)}</p>
    </section>
  );
}

export default ActiviteUne;
