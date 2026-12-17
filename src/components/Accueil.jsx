import { joursRestants } from "../utils/statistiques.js";

function Accueil() {
  const jours = joursRestants();

  return (
    <section id="accueil" className="accueil">
      <h1>Journées Tech ISTILE</h1>
      <p>Deux jours pour apprendre, échanger et entreprendre.</p>
      <p>18 et 19 mars 2027, Campus ISTILE</p>
      <p><strong>{jours}</strong> jour(s) avant l'ouverture</p>
    </section>
  );
}

export default Accueil;
