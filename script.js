 // Mode sombre + impression du CV
const racine = document.documentElement;
const boutonTheme = document.getElementById("btn-theme");
const boutonImprimer = document.getElementById("btn-imprimer");

// Lecture du thème enregistré, sinon préférence du système
function themeInitial() {
    try {
        const enregistre = localStorage.getItem("theme-cv");
        if (enregistre === "dark" || enregistre === "light") {
            return enregistre;
        }
    } catch (erreur) {
        // localStorage indisponible : on continue sans mémoriser
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function appliquerTheme(theme) {
    const sombre = theme === "dark";
    racine.setAttribute("data-theme", theme);
    boutonTheme.setAttribute("aria-pressed", String(sombre));
    boutonTheme.innerHTML = sombre
        ? '<i class="fa-solid fa-sun" aria-hidden="true"></i> Mode clair'
        : '<i class="fa-solid fa-moon" aria-hidden="true"></i> Mode sombre';
}

appliquerTheme(themeInitial());

boutonTheme.addEventListener("click", () => {
    const suivant = racine.getAttribute("data-theme") === "dark" ? "light" : "dark";
    appliquerTheme(suivant);
    try {
        localStorage.setItem("theme-cv", suivant);
    } catch (erreur) {
        // pas grave si l'enregistrement échoue
    }
});

boutonImprimer.addEventListener("click", () => window.print());
