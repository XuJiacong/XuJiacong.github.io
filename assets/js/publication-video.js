(function () {
  document.querySelectorAll("[data-video-sound-toggle]").forEach(function (button) {
    var video = document.getElementById(button.getAttribute("aria-controls"));
    if (!video) return;

    var updateButton = function () {
      var soundEnabled = !video.muted && video.volume > 0;
      button.textContent = soundEnabled ? "Mute sound" : "Enable sound";
      button.setAttribute("aria-pressed", String(soundEnabled));
    };

    button.addEventListener("click", function () {
      var soundEnabled = !video.muted && video.volume > 0;
      video.muted = soundEnabled;

      if (!soundEnabled) {
        if (video.volume === 0) video.volume = 1;
        if (video.paused) video.play().catch(function () {});
      }

      updateButton();
    });

    video.addEventListener("volumechange", updateButton);
    updateButton();
    button.hidden = false;
  });
})();
