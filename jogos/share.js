const copyButton = document.querySelector("#copy-link");
const catalogLink = document.querySelector("#catalog-link");
const status = document.querySelector("#copy-status");

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(catalogLink.href);
      status.textContent = "Link copiado.";
    } catch {
      status.textContent = "Toque e segure o endereço acima para copiá-lo.";
      catalogLink.focus();
    }
  });
}
