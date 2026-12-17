import { activites } from "../data/activites.js";

function Inscription() {
  // Formulaire visuel : aucun traitement, on empêche juste le rechargement
  const envoyer = (e) => e.preventDefault();

  return (
    <section id="inscription" className="contenu">
      <h2>Inscription</h2>
      <form className="formulaire" onSubmit={envoyer}>
        <label htmlFor="nom">Nom complet</label>
        <input id="nom" name="nom" type="text" />

        <label htmlFor="email">Adresse e-mail</label>
        <input id="email" name="email" type="email" />

        <label htmlFor="activite">Activité</label>
        <select id="activite" name="activite">
          {activites.map(({ id, titre }) => (
            <option key={id} value={id}>{titre}</option>
          ))}
        </select>

        <button type="submit">S'inscrire</button>
      </form>
    </section>
  );
}

export default Inscription;
