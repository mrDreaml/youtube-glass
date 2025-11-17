class GlassToggler extends HTMLElement {
  constructor() {
    super();
    this.toggleEl = this.shadowRoot.querySelector("[data-id='toggle']");
  }

  connectedCallback() {
    this.onclick = () => {
      if (this.hasAttribute("active")) {
        this.toggleEl.style.animation = "toggleOff 0.3s ease-in-out forwards";
        this.toggleEl.addEventListener(
          "animationend",
          () => {
            this.toggleEl.style.animation = "";
          },
          { once: true }
        );
      }

      this.toggleAttribute("active", !this.hasAttribute("active"));
    };
  }
}

customElements.define("glass-toggler", GlassToggler);
