import { anneeCourante } from "../utils/statistiques.js";

function Footer() {
  return (
    <footer className="pied">
      <p>© {anneeCourante()} ISTILE. Contact : contact@example.com</p>
    </footer>
  );
}

export default Footer;
