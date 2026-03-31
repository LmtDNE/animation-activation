document.addEventListener("DOMContentLoaded", () => {
  const character = document.querySelector(".character");

  if (!character) {
    return;
  }

  const directionMap = {
    ArrowDown: "down",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowLeft: "left",
    s: "down",
    d: "right",
    w: "up",
    a: "left",
  };

  document.addEventListener("keydown", (event) => {
    const direction = directionMap[event.key] ?? directionMap[event.key.toLowerCase()];

    if (!direction) {
      return;
    }

    character.dataset.direction = direction;
  });
});
