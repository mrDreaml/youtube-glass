const DEFAULT_PARAMS = {
    isShadow: false,
    style: {
        borderRadius: '1em'
    },
    scale: 90,
    shadowScale: '8px',
    strength: 0.9,
    blur: 0,
}

export const useGlassMaterial = async (rootEl, { isShadow, style, shadowScale = DEFAULT_PARAMS.shadowScale,
  scale = DEFAULT_PARAMS.scale, strength = DEFAULT_PARAMS.strength, blur = DEFAULT_PARAMS.blur, onReadyCallback  } = DEFAULT_PARAMS) => {
    const shadowRoot = isShadow ? rootEl.shadowRoot : rootEl
  shadowRoot.innerHTML += `
          <style data-id="temp-style">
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
              box-shadow: inset ${shadowScale} 0 ${shadowScale} -${shadowScale} #ff8500, inset 0 -${shadowScale} ${shadowScale} -${shadowScale} #800000, inset 0 ${shadowScale} ${shadowScale} -${shadowScale} #80ff00, inset -${shadowScale} 0 ${shadowScale} -${shadowScale} #008400;
              border-radius: ${style.borderRadius};
            }
      </style>
      <div class="__temp-shape-wrapper" data-id="temp-shape-wrapper">
        <div data-id="temp-shape-displacement" class='__temp-shape-displacement'></div>
      </div>
    `;

    const tempDieplacementShapeEl = shadowRoot.querySelector(
      "[data-id=temp-shape-displacement]"
    );

    const displacementImgBlob = await htmlToImage.toBlob(tempDieplacementShapeEl);
    const displacementImgLink = URL.createObjectURL(displacementImgBlob);

    shadowRoot.querySelector("[data-id=temp-shape-wrapper]").remove();
    shadowRoot.querySelector("[data-id=temp-style]").remove();
    const imageId = displacementImgLink.split("/").at(-1);

    rootEl.style.backdropFilter = `url(#${imageId})`;

    const { width, height } = rootEl.getBoundingClientRect();

    rootEl.insertAdjacentHTML(
      "afterend",
      `
    <svg color-interpolation-filters="sRGB" style="display:none" >
              <defs>
                  <filter id="${imageId}">
                  <feImage href="./assets/magnifying-map.png" x="0" y="0" preserveAspectRatio="none" result="magnifying_displacement_map"></feImage>
                      <feDisplacementMap in="SourceGraphic" in2="magnifying_displacement_map" scale="9"
                          xChannelSelector="R" yChannelSelector="G" result="magnified_source"></feDisplacementMap>
                      <feGaussianBlur in="magnified_source" stdDeviation="${blur}" result="blurred_source"></feGaussianBlur>
                      <feImage href="${displacementImgLink}" x="0" y="0" width="${width}"
                          height="${height}" result="displacement_map"></feImage>
                      <feDisplacementMap in="blurred_source" in2="displacement_map" scale="${scale}"
                          xChannelSelector="R" yChannelSelector="G" result="displaced"></feDisplacementMap>
                      <feComponentTransfer in="displaced_saturated" result="res">
                          <feFuncA type="linear" slope="${strength}"></feFuncA>
                      </feComponentTransfer>
                      <feBlend in="res" in2="withSaturation" mode="normal"></feBlend>
                  </filter>
              </defs>
          </svg>
    `
    );

    setTimeout(() => {
      rootEl.style.opacity = "0";
      setTimeout(() => {
        rootEl.style.removeProperty("opacity");
        onReadyCallback && onReadyCallback()
      }, 100);
    });
}