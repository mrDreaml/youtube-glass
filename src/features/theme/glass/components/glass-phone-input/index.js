import GlassMaskedField from "../../shared-components/glass-masked-field/index.js";

class GlassPhoneInput extends GlassMaskedField {
  constructor() {
    super();
  }

  connectedCallback() {
    super.connectedCallback();
  }

  validate({ isTouched = false } = {}) {
    if (isTouched) {
      this.setAttribute("touched", "");
    }

    const value = this.inputEl.value;
    const pattern = this.getAttribute("pattern")
    const replaceToken = this.getAttribute("replace-token");

    if (this.hasAttribute("required") && value.includes(replaceToken)) {
      super._handleInvalid(
        { valueMissing: true },
        this.getAttribute("required-message") || "Phone is required"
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
}

customElements.define("glass-phone-input", GlassPhoneInput);
