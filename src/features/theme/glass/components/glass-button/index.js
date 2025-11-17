class GlassButton extends HTMLElement {
  #internals = null;
  static formAssociated = true;
  static observedAttributes = ["type"];

  constructor() {
    super();
    this.#internals = this.attachInternals();
  }

  connectedCallback() {
    this.#prerender();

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

  async #prerender() {
    this.shadowRoot.innerHTML += `
          <style>
            .__temp-shape-wrapper {
              position: absolute;
                  width: 100%;
                  height: 100%;
                  left: 0;
                  top: 0;
                  opacity: 0;
            }
            .__temp-shape-displacement {
              width: 100%;
              height: 100%;
              background-color: #808000;
              position: absolute;
              left: 0;
              top: 0;
              box-shadow: inset .5em 0 .5em -.5em #ff8500, inset 0 -.5em .5em -.5em #800000, inset 0 .5em .5em -.5em #80ff00, inset -.5em 0 .5em -.5em #008400;
              border-radius: 75px;
            }
      </style>
      <div class="__temp-shape-wrapper" data-id="temp-shape-wrapper">
        <div data-id="temp-shape-displacement" class='__temp-shape-displacement'></div>
      </div>
    `;

    const tempDieplacementShapeEl = this.shadowRoot.querySelector(
      "[data-id=temp-shape-displacement]"
    );

    const displacementImgBlob = await htmlToImage.toBlob(tempDieplacementShapeEl);
    const displacementImgLink = URL.createObjectURL(displacementImgBlob);

    this.shadowRoot.querySelector("[data-id=temp-shape-wrapper]").remove();
    const imageId = displacementImgLink.split("/").at(-1);

    this.style.backdropFilter = `url(#${imageId})`;

    const { width, height } = this.getBoundingClientRect();

    this.insertAdjacentHTML(
      "afterend",
      `
    <svg color-interpolation-filters="sRGB" style="display:none" >
              <defs>
                  <filter id="${imageId}">
                  <feImage href="/src/features/theme/glass/assets/magnifying-map.png" x="0" y="0" preserveAspectRatio="none" result="magnifying_displacement_map"></feImage>
                      <feDisplacementMap in="SourceGraphic" in2="magnifying_displacement_map" scale="4"
                          xChannelSelector="R" yChannelSelector="G" result="magnified_source"></feDisplacementMap>
                      <feGaussianBlur in="magnified_source" stdDeviation="0" result="blurred_source"></feGaussianBlur>
                      <feImage href="${displacementImgLink}" x="0" y="0" width="${width}"
                          height="${height}" result="displacement_map"></feImage>
                      <feDisplacementMap in="blurred_source" in2="displacement_map" scale="90"
                          xChannelSelector="R" yChannelSelector="G" result="displaced"></feDisplacementMap>
                      <feImage href="" x="0" y="0" width="210"
                          height="150" result="specular_layer"></feImage>
                      <feComposite in="displaced_saturated" in2="specular_layer" operator="in"
                          result="specular_saturated"></feComposite>
                      <feComponentTransfer in="specular_layer" result="specular_faded">
                          <feFuncA type="linear" slope="0.5"></feFuncA>
                      </feComponentTransfer>
                      <feBlend in="specular_saturated" in2="displaced" mode="normal" result="withSaturation">
                      </feBlend>
                      <feBlend in="specular_faded" in2="withSaturation" mode="normal"></feBlend>
                  </filter>
              </defs>
          </svg>
    `
    );

    setTimeout(() => {
      this.style.opacity = ".999";
      setTimeout(() => {
        this.style.removeProperty("opacity");
      }, 3000);
    });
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
