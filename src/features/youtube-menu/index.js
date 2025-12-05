import { useGlassMaterial } from "/src/features/glass-material";

class YoutubeMenu extends HTMLElement {
  #menuIsOpened = false;
  constructor() {
    super();

    this.menuContentEl = this.shadowRoot.querySelector(
      "[data-id=menu-content]"
    );
    this.menuButtonEl = this.shadowRoot.querySelector("[name=menu-button]");
    this.menuContentEl.style.opacity = "0";
  }

  connectedCallback() {
    this.menuButtonEl.onclick = () => {
      this.toggleMenu();
    };
  }

  initGlass() {
    useGlassMaterial(this.menuContentEl, {
      isShadow: false,
      style: {
        borderRadius: "1em",
      },
      blur: 10,
      shadowScale: "12px",
      onReadyCallback: () => {
        this.menuContentEl.style.opacity = "0";
      },
    });
  }

  toggleMenu() {
    if (this.#menuIsOpened) {
      this.closeMenu();
    } else {
      this.openMenu();
    }
  }

  closeMenu() {
    this.menuContentEl.style.opacity = "0";
    this.#menuIsOpened = false;
  }

  openMenu() {
    this.menuContentEl.style.opacity = "1";
    this.#menuIsOpened = true;
  }
}

customElements.define("youtube-menu", YoutubeMenu);
