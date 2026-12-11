const dialog = document.querySelector("#content-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dialogCategory = document.querySelector("#dialog-category");
const closeButton = document.querySelector(".dialog-close");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
let lastTrigger = null;

const modalLabels = {
  message: "MESSAGE",
  voice: "VOICE",
  lesson: "LESSON",
  campaign: "SPECIAL CAMPAIGN",
  faq: "Q&A",
  access: "ACCESS",
};

function openModal(name, trigger) {
  const template = document.querySelector(`#modal-${name}`);
  if (!template || !dialog || !dialogContent) return;

  lastTrigger = trigger && !dialog.contains(trigger) ? trigger : null;
  dialogContent.replaceChildren(template.content.cloneNode(true));
  dialogCategory.textContent = modalLabels[name];
  if (!dialog.open) dialog.showModal();
  closeButton.focus();
  siteNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function closeModal() {
  if (!dialog.open || dialog.classList.contains("is-closing")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    dialog.close();
    return;
  }

  dialog.classList.add("is-closing");
  window.setTimeout(() => {
    dialog.classList.remove("is-closing");
    if (dialog.open) dialog.close();
  }, 220);
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const trigger = event.target.closest("[data-modal-open]");
  if (trigger) openModal(trigger.dataset.modalOpen, trigger);
});

closeButton.addEventListener("click", closeModal);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeModal();
});
dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeModal();
});
dialog.addEventListener("close", () => {
  lastTrigger?.focus();
  lastTrigger = null;
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav.classList.toggle("is-open", !isExpanded);
});

window.setTimeout(() => {
  const showCampaign = () => openModal("campaign", null);
  if (dialog.open) {
    dialog.addEventListener("close", showCampaign, { once: true });
  } else {
    showCampaign();
  }
}, 5000);
