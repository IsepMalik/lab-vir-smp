/* labVir - Core Interactive Helpers (100% Offline, HP & PID Ready) */
window.LabVir = (function () {
  let toastTimer = null;

  function showToast(msg, duration = 2200) {
    let el = document.querySelector(".lab-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "lab-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), duration);
  }

  function initTabs() {
    const tabs = document.querySelectorAll("[data-tab-target]");
    if (!tabs.length) return;
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-tab-target");
        const group = btn.closest(".lab-panel") || document;
        group.querySelectorAll("[data-tab-target]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        group.querySelectorAll(".tab-pane").forEach((pane) => {
          pane.classList.toggle("is-active", pane.id === targetId);
        });
      });
    });
  }

  function initConceptDrawers() {
    document.querySelectorAll(".concept-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const drawer = btn.closest(".concept-drawer");
        if (!drawer) return;
        const open = drawer.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        const icon = btn.querySelector("[data-drawer-icon]");
        if (icon) icon.textContent = open ? "▲" : "▼";
      });
    });
  }

  function initFullscreen() {
    const fsBtns = document.querySelectorAll("[data-action='fullscreen']");
    fsBtns.forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
            showToast("Mode layar penuh aktif");
          } else {
            await document.exitFullscreen();
            showToast("Keluar dari layar penuh");
          }
        } catch (err) {
          showToast("Browser tidak mendukung layar penuh");
        }
      });
    });
    document.addEventListener("fullscreenchange", () => {
      const isFs = !!document.fullscreenElement;
      fsBtns.forEach((btn) => {
        btn.textContent = isFs ? "✕ Keluar Fullscreen" : "⛶ Fullscreen";
      });
    });
  }

  function initAudioIntro() {
    document.querySelectorAll("[data-audio-btn]").forEach((btn) => {
      const audioId = btn.getAttribute("data-audio-btn");
      const audio = document.getElementById(audioId);
      if (!audio) return;

      const labelIdle = btn.getAttribute("data-label-idle") || "▶ Intro (20 dtk)";
      const labelPlay = btn.getAttribute("data-label-play") || "⏸ Jeda Intro";

      btn.addEventListener("click", async () => {
        try {
          if (audio.paused) {
            audio.currentTime = audio.ended ? 0 : audio.currentTime;
            await audio.play();
          } else {
            audio.pause();
          }
        } catch (err) {
          showToast("Audio gagal diputar di browser ini");
        }
      });

      audio.addEventListener("play", () => {
        btn.classList.add("is-playing");
        btn.textContent = labelPlay;
      });
      audio.addEventListener("pause", () => {
        btn.classList.remove("is-playing");
        btn.textContent = labelIdle;
      });
      audio.addEventListener("ended", () => {
        btn.classList.remove("is-playing");
        btn.textContent = labelIdle;
      });
    });
  }

  function initReset(onReset) {
    document.querySelectorAll("[data-action='reset']").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof onReset === "function") onReset();
        showToast("Simulasi direset ke awal");
      });
    });
  }

  function setMissionDone(id, isDone, customLabel) {
    const card = document.getElementById(id);
    if (!card) return;
    const wasDone = card.classList.contains("is-done");
    card.classList.toggle("is-done", !!isDone);
    const badge = card.querySelector(".mission-status");
    if (badge) {
      badge.textContent = customLabel || (isDone ? "✓ Berhasil" : "Belum");
    }
    if (isDone && !wasDone) {
      showToast("Mantap! Misi berhasil diselesaikan");
    }
  }

  function init(options = {}) {
    initTabs();
    initConceptDrawers();
    initFullscreen();
    initAudioIntro();
    if (options.onReset) initReset(options.onReset);
  }

  return { init, showToast, setMissionDone };
})();