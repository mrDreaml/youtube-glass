import { useGlassMaterial } from "/src/features/glass-material";

class YoutubeVideoControls extends HTMLElement {
  static observedAttributes = ["pause"];
  #isSettingsOpened = false;
  constructor() {
    super();

    this.playerBarEl = this.shadowRoot.querySelector("[data-id=player-bar]");
    this.videoNameButtonEl = this.shadowRoot.querySelector(
      "[data-id=video-name-button]"
    );
    this.settingsMenuEl = this.shadowRoot.querySelector(
      "[data-id=settings-menu]"
    );

    this.closeSettings();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "pause") {
      const isPlay = newValue !== "";
      this.setStatus(isPlay);
    }
  }

  connectedCallback() {
    this.shadowRoot.addEventListener("click", (event) => {
      const isSettings = event.target.closest("button[name=settings]");
      const isFullscreen = event.target.closest("button[name=fullscreen]");
      const isPlayButton = event.target.closest("button[name=play-button]");

      if (isSettings) {
        this.toggleSettings();
      } else if (isFullscreen) {
        this.toggleFullscreen();
      } else if (isPlayButton) {
        this.onTogglePlay && this.onTogglePlay();
      }
    });
  }

  initGlass() {
    this.glassIconButtonEls = this.shadowRoot.querySelectorAll(
      "[data-id=glass-icon-button]"
    );
    this.glassIconButtonEls.forEach((el) => {
      useGlassMaterial(el, {
        isShadow: false,
        style: {
          borderRadius: "1em",
        },
        scale: 90,
      });
    });

    useGlassMaterial(this.playerBarEl, {
      isShadow: false,
      style: {
        borderRadius: "10px",
      },
      scale: 1,
    });

    useGlassMaterial(this.videoNameButtonEl, {
      isShadow: false,
      style: {
        borderRadius: "2em",
      },
      scale: 90,
    });

    useGlassMaterial(this.settingsMenuEl, {
      isShadow: false,
      style: {
        borderRadius: "1em",
      },
      blur: 10,
      scale: 90,
      onReadyCallback: () => {
        this.closeSettings();
      },
    });
  }

  toggleSettings() {
    if (this.#isSettingsOpened) {
      this.closeSettings();
    } else {
      this.openSettings();
    }
  }

  openSettings() {
    this.settingsMenuEl.style.opacity = "1";
    this.#isSettingsOpened = true;
  }

  closeSettings() {
    this.settingsMenuEl.style.opacity = "0";
    this.#isSettingsOpened = false;
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.body.requestFullscreen();
    } else {
      document.exitFullscreen?.();
    }
  }

  setProgress(value) {
    this.style.setProperty("--progress", value);
  }

  setStatus(isPlay) {
    const controlPausePathEl = this.shadowRoot.querySelector(
      "[data-id=control-pause-path]"
    );
    const controlPlayPathEl = this.shadowRoot.querySelector(
      "[data-id=control-play-path]"
    );
    if (isPlay) {
      controlPausePathEl.style.removeProperty("visibility");
      controlPlayPathEl.style.visibility = "hidden";
    } else {
      controlPlayPathEl.style.removeProperty("visibility");
      controlPausePathEl.style.visibility = "hidden";
    }
  }
}

customElements.define("youtube-video-controls", YoutubeVideoControls);
