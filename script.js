const video = document.querySelector("video");
const progress = document.querySelector(".progress");
const progressBar = document.querySelector(".progress__filled");
const toggle = document.querySelector(".toggle");
const skipButtons = document.querySelectorAll("[data-skip]");
const ranges = document.querySelectorAll(".player__slider");
const volumeInput = document.querySelector('input[name="volume"]');
const speedInput = document.querySelector('.playbackSpeed, input[name="playbackRate"]');
const speedBar = document.querySelector(".speed-bar");

function togglePlay() {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
}

function updateButton() {
  toggle.textContent = video.paused ? "❚❚" : "►";
}

function skip() {
  const skipTime = parseFloat(this.dataset.skip);
  if (!isNaN(skipTime) && !isNaN(video.duration)) {
    video.currentTime = Math.min(Math.max(video.currentTime + skipTime, 0), video.duration);
  } else if (!isNaN(skipTime)) {
    video.currentTime = Math.max(video.currentTime + skipTime, 0);
  }
}

function handleRangeUpdate() {
  if (this.name === "volume") {
    video.volume = parseFloat(this.value);
  } else if (this.name === "playbackRate" || this.classList.contains("playbackSpeed")) {
    const rate = parseFloat(this.value);
    video.playbackRate = rate;
    if (speedBar) {
      speedBar.textContent = `${rate}x`;
    }
  }
}

function handleProgress() {
  if (video.duration) {
    const percent = (video.currentTime / video.duration) * 100;
    if (progressBar) {
      progressBar.style.width = `${percent}%`;
    }
  }
}

function scrub(e) {
  if (!progress || !video.duration) return;
  const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
  video.currentTime = scrubTime;
}

// Initial states matching the problem example
if (volumeInput) {
  video.volume = parseFloat(volumeInput.value) || 0.75;
}
if (speedInput) {
  video.playbackRate = parseFloat(speedInput.value) || 1;
}
if (progressBar && !progressBar.style.width) {
  progressBar.style.width = "50%";
}
updateButton();

video.addEventListener("click", togglePlay);
video.addEventListener("play", updateButton);
video.addEventListener("pause", updateButton);
video.addEventListener("timeupdate", handleProgress);

toggle.addEventListener("click", togglePlay);

skipButtons.forEach((button) => {
  button.addEventListener("click", skip);
});

ranges.forEach((range) => {
  range.addEventListener("change", handleRangeUpdate);
  range.addEventListener("mousemove", handleRangeUpdate);
});

let mousedown = false;
if (progress) {
  progress.addEventListener("click", scrub);
  progress.addEventListener("mousemove", (e) => mousedown && scrub(e));
  progress.addEventListener("mousedown", () => (mousedown = true));
  window.addEventListener("mouseup", () => (mousedown = false));
}