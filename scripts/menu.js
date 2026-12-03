(() => {
  const modal = document.getElementById("modal");
  const title = document.getElementById("modal-title");
  const content = document.getElementById("modal-content");
  const closeButton = document.getElementById("close-modal");
  const clickSound = new Audio("./minecraft_click.mp3");
  clickSound.preload = "auto";
  // Menu music: starts after the first user interaction because browsers
  // block audible autoplay. It loops only while this menu page is active.
  const menuMusic = new Audio("./Aerie.ogg");
  menuMusic.loop = true;
  menuMusic.preload = "auto";
  menuMusic.volume = 0.35;
  let musicStarted = false;

  function startMenuMusic() {
    if (musicStarted) return;
    menuMusic.play().then(() => {
      musicStarted = true;
    }).catch(() => {
      // A later user interaction can retry if the browser blocks playback.
    });
  }

  document.addEventListener("pointerdown", startMenuMusic, { once: true });
  document.addEventListener("keydown", startMenuMusic, { once: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      menuMusic.pause();
    } else if (musicStarted) {
      menuMusic.play().catch(() => {});
    }
  });
  window.addEventListener("pagehide", () => {
    menuMusic.pause();
    menuMusic.currentTime = 0;
  });


  // Play the uploaded Minecraft click sound for menu and dialog buttons.
  document.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || button.disabled) return;
    const sound = clickSound.cloneNode();
    sound.volume = 0.7;
    sound.play().catch(() => {});
  }, true);

  function openModal(heading, markup) {
    title.textContent = heading;
    content.innerHTML = markup;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    closeButton.focus();
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.getElementById("singleplayer").addEventListener("click", () => {
    openModal("Singleplayer", '<p class="modal-copy">Your worlds will live here. The world creation screen and playable 3D game are the next development stage.</p><p class="modal-copy">The main menu is ready — the actual world is coming next.</p><button class="modal-action" id="world-ok">Back to menu</button>');
    document.getElementById("world-ok").addEventListener("click", closeModal);
  });

  document.getElementById("multiplayer").addEventListener("click", () => {
    openModal("Multiplayer", '<p class="modal-copy">Multiplayer is planned for a future BrowserCraft update.</p><button class="modal-action" id="multi-ok">Got it</button>');
    document.getElementById("multi-ok").addEventListener("click", closeModal);
  });

  document.getElementById("settings").addEventListener("click", () => {
    openModal("Settings", '<div class="setting-row"><span>Display mode</span><button id="fullscreen-toggle">Toggle fullscreen</button></div><p class="modal-copy">More game and graphics settings will be added as the game engine is built.</p>');
    document.getElementById("fullscreen-toggle").addEventListener("click", async () => {
      try {
        if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
        else await document.exitFullscreen();
      } catch (error) {
        content.insertAdjacentHTML("beforeend", '<p class="modal-copy">Fullscreen is not available in this browser window.</p>');
      }
    });
  });

  document.getElementById("credits").addEventListener("click", () => {
    openModal("Credits", '<p class="modal-copy"><strong>BrowserCraft</strong><br>A small browser-based block-building game project.</p><p class="modal-copy">Created by Zac. More contributors and credits will be listed here as the project grows.</p><button class="modal-action" id="credits-ok">Back to menu</button>');
    document.getElementById("credits-ok").addEventListener("click", closeModal);
  });

  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
})();