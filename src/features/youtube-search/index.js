import { useGlassMaterial } from "/src/features/glass-material";

class YoutubeSearch extends HTMLElement {
  constructor() {
    super();
  }

  initGlass() {
    useGlassMaterial(this, {
      isShadow: true,
      style: {
        borderRadius: "75px",
      },
      blur: 1,
    });
  }
}

customElements.define("youtube-search", YoutubeSearch);
