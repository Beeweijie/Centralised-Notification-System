const inertButtons = document.querySelectorAll("button");
const mapImage = document.querySelector(".flood-map-image");

inertButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.add("pressed");

    window.clearTimeout(button._prototypeTimer);
    button._prototypeTimer = window.setTimeout(() => {
      button.classList.remove("pressed");
    }, 180);
  });
});

if (mapImage) {
  const mapStage = mapImage.closest(".flood-map-stage");

  mapImage.addEventListener("load", () => {
    mapStage.classList.add("map-loaded");
  });

  mapImage.addEventListener("error", () => {
    mapStage.classList.remove("map-loaded");
  });
}
