// Ce site et l'IA : la scène des robots. Les robots déclarés dans robots.txt arrivent
// un par un, s'arrêtent devant la barrière, lisent « Disallow: / », font demi-tour et
// repartent. Le dernier ne lit pas le fichier : il traverse la barrière et entre dans
// le site. La scène se joue quand elle arrive à l'écran, et peut être rejouée.
// Si la personne a demandé à réduire les animations, la scène reste figée sur son état
// final, tel que le dessine la feuille de style.

const scene = document.querySelector("[data-scene-robots]");
const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;

const DUREE_REFUS = 3400; // trajet d'un robot déclaré : arrivée, lecture, départ (ms)
const ECART = 1500; // décalage entre deux arrivées (ms)
const DUREE_INTRUS = 2600; // trajet de l'intrus jusque dans le site (ms)

const etapes = (liste) => liste.map((k) => ({ easing: "ease-in-out", ...k }));

let animations = [];

function jouer() {
  for (const a of animations) a.cancel();
  animations = [];
  const piste = scene.querySelector(".scene-robots__piste");
  const site = scene.querySelector(".scene-robots__zone--site");
  const rejouer = scene.querySelector("[data-rejouer]");
  rejouer.hidden = true;
  scene.classList.add("en-scene");

  // Distance à parcourir pour qu'un robot parte du bord gauche, hors champ.
  const depuisLeBord = (robot) =>
    -(robot.getBoundingClientRect().right - piste.getBoundingClientRect().left + 24);

  const refuses = [...scene.querySelectorAll(".robot--refuse")];
  refuses.forEach((robot, i) => {
    const x = depuisLeBord(robot);
    const options = { duration: DUREE_REFUS, delay: i * ECART, fill: "both" };
    animations.push(
      robot.animate(
        etapes([
          { offset: 0, opacity: 0, transform: `translateX(${x}px)` },
          { offset: 0.08, opacity: 1 },
          // Arrivé devant la barrière, il lit le fichier…
          { offset: 0.38, transform: "translateX(0)" },
          { offset: 0.62, transform: "translateX(0)" },
          // … et repart.
          { offset: 0.94, opacity: 1 },
          { offset: 1, opacity: 0, transform: `translateX(${x}px)` },
        ]),
        options,
      ),
      // Demi-tour : l'icône se retourne (le nom, lui, reste lisible).
      robot.querySelector("svg").animate(
        [
          { offset: 0, transform: "scaleX(1)" },
          { offset: 0.6, transform: "scaleX(1)" },
          { offset: 0.66, transform: "scaleX(-1)" },
          { offset: 1, transform: "scaleX(-1)" },
        ],
        options,
      ),
      // La réponse du fichier apparaît pendant la lecture.
      robot.querySelector(".robot__refus").animate(
        [
          { offset: 0, opacity: 0 },
          { offset: 0.4, opacity: 0 },
          { offset: 0.44, opacity: 1 },
          { offset: 0.62, opacity: 1 },
          { offset: 0.66, opacity: 0 },
          { offset: 1, opacity: 0 },
        ],
        options,
      ),
    );
  });

  // L'intrus traverse sans s'arrêter, et le site s'allume à son entrée.
  const intrus = scene.querySelector(".robot--intrus");
  const debutIntrus = refuses.length * ECART + 400;
  const x = depuisLeBord(intrus);
  const passage = intrus.animate(
    etapes([
      { offset: 0, opacity: 0, transform: `translateX(${x}px)` },
      { offset: 0.12, opacity: 1 },
      { offset: 1, opacity: 1, transform: "translateX(0)" },
    ]),
    { duration: DUREE_INTRUS, delay: debutIntrus, fill: "both" },
  );
  const alerte = site.animate(
    [
      { backgroundColor: "rgb(255 224 74 / 0)" },
      { backgroundColor: "rgb(255 224 74 / 0.7)" },
      { backgroundColor: "rgb(42 62 208 / 0.08)" },
    ],
    { duration: 900, delay: debutIntrus + DUREE_INTRUS * 0.75 },
  );
  animations.push(passage, alerte);

  alerte.finished.then(() => (rejouer.hidden = false)).catch(() => {});
}

if (scene && !reduit) {
  scene.querySelector("[data-rejouer]").addEventListener("click", jouer);
  if ("IntersectionObserver" in window) {
    const observateur = new IntersectionObserver(
      (entrees) => {
        if (entrees.some((e) => e.isIntersecting)) {
          observateur.disconnect();
          jouer();
        }
      },
      { threshold: 0.5 },
    );
    observateur.observe(scene);
  } else {
    jouer();
  }
}
