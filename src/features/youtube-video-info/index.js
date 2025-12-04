import { useGlassMaterial } from "/src/features/glass-material";

class YoutubeVideoInfo extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    useGlassMaterial(this, {
      isShadow: true,
      style: {
        borderRadius: "2em",
      },
      scale: 200,
      shadowScale: '12px',
      blur: 1
    });
  }
}

customElements.define("youtube-video-info", YoutubeVideoInfo);
