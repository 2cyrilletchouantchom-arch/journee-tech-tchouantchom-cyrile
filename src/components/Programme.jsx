import { activiteDuCreneau, creneaux } from "../utils/statistiques.js";

function Programme() {
  const cellule = (jour, creneau) => {
    const activite = activiteDuCreneau(jour, creneau);
    return activite ? `${activite.titre} (${activite.salle})` : "-";
  };

  return (
    <section id="programme" className="contenu">
      <h2>Programme</h2>
      <div className="tableau">
        <table>
          <thead>
            <tr>
              <th>Créneau</th>
              <th>Jour 1 : 18 mars</th>
              <th>Jour 2 : 19 mars</th>
            </tr>
          </thead>
          <tbody>
            {creneaux().map((creneau) => (
              <tr key={creneau}>
                <td>{creneau}</td>
                <td>{cellule(1, creneau)}</td>
                <td>{cellule(2, creneau)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Programme;
