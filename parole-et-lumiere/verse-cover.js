(function () {
  window.showVerseCover = function (asset, canOpen) {
    if (!asset || !canOpen()) return;

    const dialog = document.createElement("dialog");
    if (typeof dialog.showModal !== "function") return;

    const storageKey = "avel:verse-cover:" + location.pathname + ":" + asset.src;
    try {
      if (sessionStorage.getItem(storageKey)) return;
    } catch {
      // L’ouverture reste disponible si le stockage de session est désactivé.
    }

    dialog.className = "verse-cover";
    dialog.setAttribute("aria-label", "Image d’ouverture du verset du jour");

    const button = document.createElement("button");
    button.type = "button";
    const image = document.createElement("img");
    image.alt = asset.alt;
    image.width = 1536;
    image.height = 1024;
    const label = document.createElement("span");
    label.textContent = "Lire le verset";

    button.append(image, label);
    dialog.append(button);

    button.addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => {
      dialog.remove();
      try {
        sessionStorage.setItem(storageKey, "1");
      } catch {
        // Le verset s’ouvre sans stockage.
      }
      const main = document.getElementById("app");
      main.setAttribute("tabindex", "-1");
      main.focus();
      window.scrollTo(0, 0);
    }, { once: true });

    image.addEventListener("load", () => {
      if (!canOpen()) return;
      document.body.append(dialog);
      dialog.showModal();
    }, { once: true });
    image.src = asset.src;
  };
})();
