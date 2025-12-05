import "/src/features/youtube-search/index.js";
import "/src/features/youtube-menu/index.js";
import "/src/features/youtube-user-navigate/index.js";
import "/src/features/youtube-video-controls/index.js";
import "/src/features/youtube-video-info/index.js";
import "/src/features/youtube-video/index.js";

const main = () => {
  const videoEl = document.getElementById("video");
  const videoControlsEl = document.getElementById("video-controls");
  const headerControlsEl = document.getElementById("header-controls");
  const footerControlsEl = document.getElementById("footer-controls");
  const videoInfoEl = document.getElementById("video-info");
  const searchEl = document.getElementById("search");
  const menuEl = document.getElementById("menu");

  videoEl.onChangeState = (isPlay) => {
    if (isPlay) {
      videoControlsEl.removeAttribute("pause");
    } else {
      videoControlsEl.setAttribute("pause", "");
    }
  };
  videoEl.onPlayerReady = () => {
    ;[videoInfoEl, videoControlsEl, searchEl, menuEl].forEach(el => el.initGlass())
  };
  videoEl.onUpdatePercentage = (value) => {
    videoControlsEl.setProgress(`${value}%`);
  };

  videoControlsEl.onTogglePlay = () => {
    videoEl.toggleAttribute("pause");
  };

  const showControls = () => {
    [headerControlsEl, footerControlsEl].forEach(
      (el) => (el.style.visibility = "visible")
    );
  };

  const hideControls = () => {
    [headerControlsEl, footerControlsEl].forEach(
      (el) => (el.style.visibility = "hidden")
    );
  };

  let lastMove = performance.now();
  const handleDelay = 10000;

  setTimeout(() => {
    hideControls();
  }, handleDelay);

  document.addEventListener("mousemove", (e) => {
    showControls();
    if (performance.now() - lastMove > handleDelay) {
      lastMove = performance.now();
      setTimeout(() => {
        hideControls();
      }, handleDelay);
    }
  });
};

document.addEventListener('DOMContentLoaded', main)
