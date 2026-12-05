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
