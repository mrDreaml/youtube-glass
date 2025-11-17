class DraggableGlass extends HTMLElement {
  #x = 0;
  #y = 0;
  #isDrag = false;
  constructor() {
    super();
  }

  connectedCallback() {
    const { width } = this.getBoundingClientRect()

    this.addEventListener("mousedown", (event) => {
      this.#isDrag = true;
    });

    document.addEventListener("mouseup", (event) => {
      this.#isDrag = false;
    });

    document.addEventListener("mousemove", (event) => {
      if (!this.#isDrag) return;

      const { movementX, movementY } = event;

      if (this.#x + movementX + width < document.body.clientWidth) {
          this.#x += movementX;
      }
      this.#y += movementY;
    });

    this.render();
  }

  render() {
    const step = () => {
      if (this.#isDrag) {
        this.style.setProperty("--draggable-glass-top", this.#y + "px");
        this.style.setProperty("--draggable-glass-left", this.#x + "px");
      }

      requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }
}

customElements.define("draggable-glass", DraggableGlass);
