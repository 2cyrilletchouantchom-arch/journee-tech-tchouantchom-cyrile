// Partie D : composant corrigé (voir la liste des erreurs dans le README)
function InfosPratiques() {
  return (
    <section className="contenu">
      <h2>Infos pratiques</h2>
      <p className="lieu">Campus ISTILE, Amphi A</p>
      <img src="/favicon.svg" alt="Logo du site" width="32" height="32" />
      <label htmlFor="question">Une question ?</label>
      <input id="question" type="text" />
    </section>
  );
}

export default InfosPratiques;
