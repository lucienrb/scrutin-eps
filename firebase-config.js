export const firebaseConfig = {
  apiKey: "AIzaSyD4bfUJEftqw-JjG7IL3s8tSuVsKXiEJDg",
  authDomain: "scrutin-eps.firebaseapp.com",
  projectId: "scrutin-eps",
  storageBucket: "scrutin-eps.firebasestorage.app",
  messagingSenderId: "716811205232",
  appId: "1:716811205232:web:69db83b1639d3ce2bed2b5"
};

export const ADMIN_EMAIL = "lucienrethorebidon@gmail.com";

export function isFirebaseConfigured() {
  return (
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.includes("COLLEZ_VOTRE") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.includes("VOTRE_PROJET")
  );
}
```[span_5](start_span)[span_5](end_span)[span_6](start_span)[span_6](end_span)

4. Patiente 30 secondes (le temps que GitHub mette la page à jour) et actualise `lucienrb.github.io/scrutin-eps/admin.html` avec la flèche ronde en haut à gauche[span_7](start_span)[span_7](end_span).

*Vérification :* Le bouton **Tester le solveur hors-ligne** ouvre désormais le tableau de bord instantanément, et **Se connecter avec Google** lance la connexion Gmail.

http://googleusercontent.com/lmdx_content/WBLFdwXotEoEqmkTRhBvchzfvTCxOicCILKtdVRCIlaFCKnrkkLIDKAIyioGTERLZMBaBpkuLmgfavztVxxMlygIDNstfLZPIfQXQtLcFcPBMzZLYsIyUOEQGpzMUHsHsVFDRmIhDWkJvpIgNshAzHWGFpbGSLIIznUBMPheesQUTEMqlQnhVljLbQgPbKFjKsxVrtVufOUndqFvgFTYlQnGdXHtYTNqkZZdkcalbQeQOmzBiyHThhrdafBxfcrlPmWuUOZuUiinMHEZtzcaLaLYnEVwhwNYNDbSakYIwqQBxykZOnWrtrAlEeQILKoTfsAhNJHQqHbYrTOKeTJZQQWloPauGAYBWhAnkwnYrAqgEczjNGrHmgQVfoOCTOjDStQuWceUolVCwRFNDBElyQTKcwyKpRBFpexkGNuQTTjBgmDTWjfOPzklvRuQhHPiNMTieILPjOttUllwoDyKMiuGLmIwbNIMSCwGGsWyfiTAIgbejrWYWtEqzzsOUtKRlRWsI214969
