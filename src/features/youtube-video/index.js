const STATUS = {
  play: 1,
  stop: -1,
};
const UPDATE_PROGRESS_DELAY = 1000;

class YoutubeVideo extends HTMLElement {
  #percentage = 0;
  #status = STATUS.stop;
  static observedAttributes = ["pause"];
  constructor() {
    super();

    this.eventHandlerEl = this.shadowRoot.querySelector(
      "[data-id=event-hanlder]"
    );

    YT.ready(() => {
      this.player = new YT.Player(
        this.shadowRoot.querySelector("[data-id=video]"),
        {
          height: "100%",
          width: "100%",
          videoId: "jGztGfRujSE",
          events: {
            onStateChange: (e) => {
              this.#status = e.data;
              this.initUpdateProgress();
              this.onChangeState &&
                this.onChangeState(this.#status === STATUS.play);
            },
            onReady: () => {
              this.onPlayerReady && this.onPlayerReady() 
            }
          },
          playerVars: {
            controls: 0,
            modestbranding: 0,
            rel: 0,
            showinfo: 0,
            iv_load_policy: 3,
            disablekb: 1,
            fs: 0,
            playsinline: 1,
          },
        }
      );
    });
  }

  connectedCallback() {
    this.eventHandlerEl.onclick = () => {
      this.toggleAttribute("pause");
    };

    document.addEventListener("keydown", (event) => {
      if (event.code === "Space") {
        this.toggleAttribute("pause");
      }
    });
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "pause") {
      if (!this.player) return;

      if (newValue === "") {
        this.player.pauseVideo && this.player.pauseVideo();
      } else {
        this.player.playVideo();
      }
    }
  }

  initUpdateProgress() {
    this.updatePercentage();

    let lastTime = 0;
    const tick = (time) => {
      if (this.#status !== STATUS.play) {
        return;
      }

      if (time - lastTime > UPDATE_PROGRESS_DELAY) {
        lastTime = time;
      } else {
        requestAnimationFrame(tick);
        return;
      }

      const currentTime = this.player.getCurrentTime();
      const duration = this.player.getDuration();

      if (!duration) return;

      const percentage = (currentTime / duration) * 100;
      if (this.#percentage !== percentage) {
        this.#percentage = percentage;
        this.updatePercentage();
      }

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }

  updatePercentage() {
    this.onUpdatePercentage && this.onUpdatePercentage(this.#percentage);
  }
}

customElements.define("youtube-video", YoutubeVideo);
