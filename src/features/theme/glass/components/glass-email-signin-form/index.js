class GlassEmailSigninForm extends HTMLElement {
  constructor() {
    super();
    this.formEl = this.shadowRoot.querySelector("form");
  }

  validate() {
    const { email, password } = this.formEl.elements;

    [email, password].forEach((element) => {
      element.validate({ isTouched: true });
    });

    if (this.formEl.checkValidity()) {
      // TODO: dispatch event instead
      alert("Form is valid 😊");
    } else {
      alert("Form is invalid 🥺");
    }
  }

  connectedCallback() {
    this.shadowRoot.addEventListener("submit", (event) => {
      event.preventDefault();
      this.validate();
    });
  }
}

customElements.define("glass-email-signin-form", GlassEmailSigninForm);
