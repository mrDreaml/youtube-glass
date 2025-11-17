import GlassField from "../../shared-components/glass-field/index.js";

class GlassPasswordInput extends GlassField {
  static observedAttributes = ["show-password"];

  constructor() {
    super();
  }

  connectedCallback() {
    super.connectedCallback();

    this.inputEl.setAttribute("type", "password");

    this.inputEl.addEventListener("input", (event) => {
      event.target.value = this.formatValue(event.target.value);
    });

    this.inputEl.addEventListener("change", (event) => {
      event.target.value = this.formatValue(event.target.value);
    });
  }

  attributeChangedCallback(name, oldValue, newValue) {
    super.attributeChangedCallback();

    if (name === "show-password") {
      this.inputEl.setAttribute("type", newValue === "" ? "text" : "password");
    }
  }

  validate({ isTouched = false } = {}) {
    if (isTouched) {
      this.setAttribute("touched", "");
    }

    const value = this.inputEl.value;
    if (this.hasAttribute("required") && !value) {
      super._handleInvalid(
        { valueMissing: true },
        this.getAttribute("required-message") || "Password is required"
      );
      return;
    }
    if (
      this.hasAttribute("password-pattern") &&
      !/[A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]*$/.test(value)
    ) {
      this._handleInvalid(
        { typeMismatch: true },
        this.getAttribute("invalid-message") || "Password is invalid"
      );
      return;
    }
    if (this.customValidate) {
      const error = this.customValidate(value);
      if (error) {
        this._handleInvalid({ customError: true }, error);
        return;
      }
    }

    this._handleValid();
  }

  formatValue(value) {
    const maxLength = this.getAttribute("max-length") || Infinity;
    if (value.length > maxLength) {
      return value.slice(0, maxLength);
    }

    return value;
  }
}

customElements.define("glass-password-input", GlassPasswordInput);
