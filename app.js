(() => {
  "use strict";

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 2400);
  }

  // Product Tour Tabs
  const tabStudioBtn = document.getElementById("tabStudioBtn");
  const tabArchitectBtn = document.getElementById("tabArchitectBtn");
  const panelStudio = document.getElementById("panelStudio");
  const panelArchitect = document.getElementById("panelArchitect");

  function switchTourTab(tab) {
    const isStudio = tab === "studio";
    tabStudioBtn?.classList.toggle("active-studio", isStudio);
    tabArchitectBtn?.classList.toggle("active-architect", !isStudio);
    tabStudioBtn?.setAttribute("aria-selected", String(isStudio));
    tabArchitectBtn?.setAttribute("aria-selected", String(!isStudio));
    panelStudio?.classList.toggle("active", isStudio);
    panelArchitect?.classList.toggle("active", !isStudio);
  }

  tabStudioBtn?.addEventListener("click", () => switchTourTab("studio"));
  tabArchitectBtn?.addEventListener("click", () => switchTourTab("architect"));

  // Copy PBX Script Command
  const copyScriptCmdBtn = document.getElementById("copyScriptCmdBtn");
  const copyScriptCmdLabel = document.getElementById("copyScriptCmdLabel");

  copyScriptCmdBtn?.addEventListener("click", () => {
    const cmd = "chmod +x scripts/convert-to-pbx.sh\n./scripts/convert-to-pbx.sh ivr_audio_8khz.wav";
    navigator.clipboard
      ?.writeText(cmd)
      .then(() => {
        if (copyScriptCmdLabel) copyScriptCmdLabel.textContent = "کپی شد!";
        showToast("دستور تبدیل فرمت PBX در کلیپ‌بورد کپی شد.");
        setTimeout(() => {
          if (copyScriptCmdLabel) copyScriptCmdLabel.textContent = "کپی دستور";
        }, 2000);
      })
      .catch(() => {
        showToast("امکان کپی خودکار نبود؛ متن را دستی انتخاب کنید.");
      });
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Mobile Menu Drawer
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Screenshot Lightbox
  const lightbox = document.getElementById("screenshotLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");

  function closeLightbox() {
    lightbox?.classList.remove("open");
  }

  document.querySelectorAll(".zoomable-img").forEach((img) => {
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.getAttribute("src") || "";
      lightboxImg.alt = img.getAttribute("alt") || "";
      if (lightboxCaption) lightboxCaption.textContent = img.dataset.caption || "";
      lightbox.classList.add("open");
    });
  });

  closeLightboxBtn?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
})();
