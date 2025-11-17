class GlassField extends HTMLElement {
  _internals = null;
  static formAssociated = true;
  static observedAttributes = [];

  constructor() {
    super();
    this._internals = this.attachInternals();
    this.inputContainerEl = this.shadowRoot.querySelector(
      "[data-id='input-container']"
    );
    this.inputEl = this.shadowRoot.querySelector("[data-id='input']");
    this.errorMessageEl = this.shadowRoot.querySelector(
      "[data-id='error-message']"
    );
  }

  connectedCallback() {
    this.validate();
    this.inputEl.setAttribute("novalidate", "");
    
    this.inputEl.addEventListener("change", () => {
      this.validate({ isTouched: true });
    });
    this.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === "Escape") {
        this.blur();
      }
    });

    this.addEventListener("click", () => {
      this.inputEl.focus();
    });
  }

  focus() {
    this.inputEl.focus();
  }

  blur() {
    this.inputEl.blur();
  }

  customValidate() {}

  validate() {}

  get form() {
    return this._internals.form;
  }

  get validity() {
    return this._internals.validity;
  }

  get validationMessage() {
    return this._internals.validationMessage;
  }

  get willValidate() {
    return this._internals.willValidate;
  }

  checkValidity() {
    return this._internals.checkValidity();
  }

  reportValidity() {
    this.validate();
    this.focus();
  }

  _handleInvalid(flags, message) {
    this._internals.setValidity(flags, message);
    if (!this.hasAttribute("touched")) {
      return;
    }
    this.errorMessageEl.classList.add("visible");
    this.errorMessageEl.textContent = message;
    this.inputContainerEl.style.animation = "show-invalid .3s ease-in-out";
    this.inputContainerEl.addEventListener(
      "animationend",
      () => {
        this.inputContainerEl.style.animation = "";
      },
      { once: true }
    );
  }

  _handleValid() {
    this._internals.setValidity({ valid: true });
    if (!this.hasAttribute("touched")) {
      return;
    }
    this.errorMessageEl.classList.remove("visible");
  }
}

export default GlassField;
