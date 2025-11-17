import GlassField from "../../shared-components/glass-field/index.js";

class GlassEmailInput extends GlassField {
  constructor() {
    super();
  }

  connectedCallback() {
    super.connectedCallback();

    this.inputEl.setAttribute("type", "text");
    this.inputEl.setAttribute("inputmode", "email");
    this.inputEl.setAttribute("autocomplete", "email");

    this.inputEl.addEventListener("input", (event) => {
      event.target.value = this.formatValue(event.target.value);
    });

    this.inputEl.addEventListener("change", (event) => {
      event.target.value = this.formatValue(event.target.value);
    });
  }

  validate({ isTouched = false } = {}) {
    if (isTouched) {
      this.setAttribute("touched", "");
    }
    const value = this.inputEl.value;
    if (this.hasAttribute("required") && !value) {
      this._handleInvalid(
        { valueMissing: true },
        this.getAttribute("required-message") || "Email is required"
      );
      return;
    }
    if (
      this.hasAttribute("email-pattern") &&
      !/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
        value
      )
    ) {
      this._handleInvalid(
        { typeMismatch: true },
        this.getAttribute("invalid-message") || "Email is invalid"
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

customElements.define("glass-email-input", GlassEmailInput);
