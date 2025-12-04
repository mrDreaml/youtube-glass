import { useGlassMaterial } from "/src/features/glass-material";

class GlassButton extends HTMLElement {
  #internals = null;
  static formAssociated = true;
  static observedAttributes = ["type"];

  constructor() {
    super();
    this.#internals = this.attachInternals();
  }

  connectedCallback() {
    useGlassMaterial(this, {
      style: {
        borderRadius: '75px'
      }
    })

    this.addEventListener("click", (event) => {
      this.#handleClick();
    });

    this.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        this.#handleClick();
      }
    });

    this.setAttribute("tabindex", "0");
  }

  #handleClick() {
    this.onclick && this.onclick();

    if (this.getAttribute("type") === "submit" && this.#internals.form) {
      this.#internals.form.requestSubmit();
    }

    this.style.animation = "click 0.1s forwards ease-in-out";
    this.addEventListener(
      "animationend",
      () => {
        this.style.animation = "";
      },
      { once: true }
    );
  }
}

customElements.define("glass-button", GlassButton);
